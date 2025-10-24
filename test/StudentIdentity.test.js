const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("StudentIdentity", function () {
  let studentIdentity;
  let admin;
  let student1;
  let student2;
  let verifier1;
  let verifier2;

  beforeEach(async function () {
    [admin, student1, student2, verifier1, verifier2] = await ethers.getSigners();

    const StudentIdentity = await ethers.getContractFactory("StudentIdentity");
    studentIdentity = await StudentIdentity.deploy();
    await studentIdentity.waitForDeployment();
  });

  describe("Deployment", function () {
    it("Should set the correct admin", async function () {
      expect(await studentIdentity.admin()).to.equal(admin.address);
    });

    it("Should initialize counters to zero", async function () {
      expect(await studentIdentity.totalStudents()).to.equal(0);
      expect(await studentIdentity.totalVerifiers()).to.equal(0);
      expect(await studentIdentity.totalVerifications()).to.equal(0);
    });
  });

  describe("Student Registration", function () {
    it("Should register a student successfully", async function () {
      await studentIdentity.connect(student1).registerStudent(
        "John Doe",
        "john@example.com",
        "MIT",
        "STU001",
        "QmHash123"
      );

      expect(await studentIdentity.totalStudents()).to.equal(1);
      expect(await studentIdentity.isRegisteredStudent(student1.address)).to.be.true;

      const studentInfo = await studentIdentity.getStudent(student1.address);
      expect(studentInfo[0]).to.equal("John Doe");
      expect(studentInfo[1]).to.equal("john@example.com");
      expect(studentInfo[4]).to.be.false; // isVerified
    });

    it("Should not allow empty fields", async function () {
      await expect(
        studentIdentity.connect(student1).registerStudent(
          "",
          "john@example.com",
          "MIT",
          "STU001",
          "QmHash123"
        )
      ).to.be.revertedWith("Name cannot be empty");
    });

    it("Should not allow duplicate registration", async function () {
      await studentIdentity.connect(student1).registerStudent(
        "John Doe",
        "john@example.com",
        "MIT",
        "STU001",
        "QmHash123"
      );

      await expect(
        studentIdentity.connect(student1).registerStudent(
          "John Doe",
          "john@example.com",
          "MIT",
          "STU001",
          "QmHash123"
        )
      ).to.be.revertedWith("Student already registered");
    });

    it("Should emit StudentRegistered event", async function () {
      await expect(
        studentIdentity.connect(student1).registerStudent(
          "John Doe",
          "john@example.com",
          "MIT",
          "STU001",
          "QmHash123"
        )
      ).to.emit(studentIdentity, "StudentRegistered");
    });
  });

  describe("Verifier Management", function () {
    it("Should add a verifier", async function () {
      await studentIdentity.connect(admin).addVerifier(
        verifier1.address,
        "Harvard University"
      );

      expect(await studentIdentity.totalVerifiers()).to.equal(1);
      expect(await studentIdentity.isRegisteredVerifier(verifier1.address)).to.be.true;

      const verifierInfo = await studentIdentity.getVerifier(verifier1.address);
      expect(verifierInfo[0]).to.equal("Harvard University");
      expect(verifierInfo[1]).to.be.true; // isActive
    });

    it("Should only allow admin to add verifiers", async function () {
      await expect(
        studentIdentity.connect(student1).addVerifier(
          verifier1.address,
          "Harvard University"
        )
      ).to.be.revertedWith("Only admin can perform this action");
    });

    it("Should remove a verifier", async function () {
      await studentIdentity.connect(admin).addVerifier(
        verifier1.address,
        "Harvard University"
      );

      await studentIdentity.connect(admin).removeVerifier(verifier1.address);

      const verifierInfo = await studentIdentity.getVerifier(verifier1.address);
      expect(verifierInfo[1]).to.be.false; // isActive
    });
  });

  describe("Student Verification", function () {
    beforeEach(async function () {
      await studentIdentity.connect(student1).registerStudent(
        "John Doe",
        "john@example.com",
        "MIT",
        "STU001",
        "QmHash123"
      );

      await studentIdentity.connect(admin).addVerifier(
        verifier1.address,
        "Harvard University"
      );
    });

    it("Should verify a student", async function () {
      await studentIdentity.connect(verifier1).verifyStudent(student1.address);

      const studentInfo = await studentIdentity.getStudent(student1.address);
      expect(studentInfo[4]).to.be.true; // isVerified
      expect(studentInfo[7]).to.equal(verifier1.address); // verifiedBy

      expect(await studentIdentity.totalVerifications()).to.equal(1);
    });

    it("Should only allow active verifiers to verify", async function () {
      await expect(
        studentIdentity.connect(student2).verifyStudent(student1.address)
      ).to.be.revertedWith("Only active verifiers can perform this action");
    });

    it("Should not verify already verified student", async function () {
      await studentIdentity.connect(verifier1).verifyStudent(student1.address);

      await expect(
        studentIdentity.connect(verifier1).verifyStudent(student1.address)
      ).to.be.revertedWith("Student already verified");
    });

    it("Should emit StudentVerified event", async function () {
      await expect(
        studentIdentity.connect(verifier1).verifyStudent(student1.address)
      ).to.emit(studentIdentity, "StudentVerified");
    });
  });

  describe("Student Update", function () {
    beforeEach(async function () {
      await studentIdentity.connect(student1).registerStudent(
        "John Doe",
        "john@example.com",
        "MIT",
        "STU001",
        "QmHash123"
      );
    });

    it("Should update student information", async function () {
      await studentIdentity.connect(student1).updateStudent(
        "newemail@example.com",
        "QmNewHash456"
      );

      const studentInfo = await studentIdentity.getStudent(student1.address);
      expect(studentInfo[1]).to.equal("newemail@example.com");
      expect(studentInfo[6]).to.equal("QmNewHash456");
    });

    it("Should only allow registered students to update", async function () {
      await expect(
        studentIdentity.connect(student2).updateStudent(
          "newemail@example.com",
          "QmNewHash456"
        )
      ).to.be.revertedWith("Only registered students can perform this action");
    });
  });
});
