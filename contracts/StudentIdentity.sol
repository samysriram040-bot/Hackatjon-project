// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title StudentIdentity
 * @dev A blockchain-based digital identity system for students
 * @notice This contract allows students to register their identity and institutions to verify them
 */
contract StudentIdentity {
    
    struct Student {
        string name;
        string email;
        string institution;
        string studentId;
        bool isVerified;
        uint256 createdAt;
        string documentHash; // IPFS hash of documents
        address verifiedBy;
        uint256 verifiedAt;
    }

    struct Verifier {
        string institutionName;
        bool isActive;
        uint256 registeredAt;
        uint256 verificationCount;
    }

    // State variables
    address public admin;
    uint256 public totalStudents;
    uint256 public totalVerifiers;
    uint256 public totalVerifications;

    // Mappings
    mapping(address => Student) public students;
    mapping(address => Verifier) public verifiers;
    mapping(address => bool) public isRegisteredStudent;
    mapping(address => bool) public isRegisteredVerifier;
    
    // Events
    event StudentRegistered(
        address indexed studentAddress,
        string name,
        string email,
        string institution,
        string studentId,
        uint256 timestamp
    );
    
    event StudentVerified(
        address indexed studentAddress,
        address indexed verifier,
        string institutionName,
        uint256 timestamp
    );
    
    event VerifierAdded(
        address indexed verifierAddress,
        string institutionName,
        uint256 timestamp
    );
    
    event VerifierRemoved(
        address indexed verifierAddress,
        uint256 timestamp
    );

    event StudentUpdated(
        address indexed studentAddress,
        uint256 timestamp
    );

    // Modifiers
    modifier onlyAdmin() {
        require(msg.sender == admin, "Only admin can perform this action");
        _;
    }

    modifier onlyVerifier() {
        require(isRegisteredVerifier[msg.sender] && verifiers[msg.sender].isActive, 
                "Only active verifiers can perform this action");
        _;
    }

    modifier onlyStudent() {
        require(isRegisteredStudent[msg.sender], "Only registered students can perform this action");
        _;
    }

    /**
     * @dev Constructor sets the deployer as admin
     */
    constructor() {
        admin = msg.sender;
    }

    /**
     * @dev Register a new student identity
     * @param _name Full name of the student
     * @param _email Email address
     * @param _institution Institution name
     * @param _studentId Student ID number
     * @param _documentHash IPFS hash of identity documents
     */
    function registerStudent(
        string memory _name,
        string memory _email,
        string memory _institution,
        string memory _studentId,
        string memory _documentHash
    ) external {
        require(bytes(_name).length > 0, "Name cannot be empty");
        require(bytes(_email).length > 0, "Email cannot be empty");
        require(bytes(_institution).length > 0, "Institution cannot be empty");
        require(bytes(_studentId).length > 0, "Student ID cannot be empty");
        require(bytes(_documentHash).length > 0, "Document hash cannot be empty");
        require(!isRegisteredStudent[msg.sender], "Student already registered");

        students[msg.sender] = Student({
            name: _name,
            email: _email,
            institution: _institution,
            studentId: _studentId,
            isVerified: false,
            createdAt: block.timestamp,
            documentHash: _documentHash,
            verifiedBy: address(0),
            verifiedAt: 0
        });

        isRegisteredStudent[msg.sender] = true;
        totalStudents++;

        emit StudentRegistered(
            msg.sender,
            _name,
            _email,
            _institution,
            _studentId,
            block.timestamp
        );
    }

    /**
     * @dev Update student information
     * @param _email New email address
     * @param _documentHash New IPFS hash of documents
     */
    function updateStudent(
        string memory _email,
        string memory _documentHash
    ) external onlyStudent {
        require(bytes(_email).length > 0, "Email cannot be empty");
        require(bytes(_documentHash).length > 0, "Document hash cannot be empty");

        students[msg.sender].email = _email;
        students[msg.sender].documentHash = _documentHash;

        emit StudentUpdated(msg.sender, block.timestamp);
    }

    /**
     * @dev Verify a student's identity
     * @param _studentAddress Address of the student to verify
     */
    function verifyStudent(address _studentAddress) external onlyVerifier {
        require(isRegisteredStudent[_studentAddress], "Student not registered");
        require(!students[_studentAddress].isVerified, "Student already verified");

        students[_studentAddress].isVerified = true;
        students[_studentAddress].verifiedBy = msg.sender;
        students[_studentAddress].verifiedAt = block.timestamp;

        verifiers[msg.sender].verificationCount++;
        totalVerifications++;

        emit StudentVerified(
            _studentAddress,
            msg.sender,
            verifiers[msg.sender].institutionName,
            block.timestamp
        );
    }

    /**
     * @dev Add a new verifier (institution)
     * @param _verifierAddress Address of the verifier
     * @param _institutionName Name of the institution
     */
    function addVerifier(
        address _verifierAddress,
        string memory _institutionName
    ) external onlyAdmin {
        require(_verifierAddress != address(0), "Invalid verifier address");
        require(bytes(_institutionName).length > 0, "Institution name cannot be empty");
        require(!isRegisteredVerifier[_verifierAddress], "Verifier already registered");

        verifiers[_verifierAddress] = Verifier({
            institutionName: _institutionName,
            isActive: true,
            registeredAt: block.timestamp,
            verificationCount: 0
        });

        isRegisteredVerifier[_verifierAddress] = true;
        totalVerifiers++;

        emit VerifierAdded(_verifierAddress, _institutionName, block.timestamp);
    }

    /**
     * @dev Remove a verifier
     * @param _verifierAddress Address of the verifier to remove
     */
    function removeVerifier(address _verifierAddress) external onlyAdmin {
        require(isRegisteredVerifier[_verifierAddress], "Verifier not registered");
        
        verifiers[_verifierAddress].isActive = false;
        
        emit VerifierRemoved(_verifierAddress, block.timestamp);
    }

    /**
     * @dev Reactivate a verifier
     * @param _verifierAddress Address of the verifier to reactivate
     */
    function reactivateVerifier(address _verifierAddress) external onlyAdmin {
        require(isRegisteredVerifier[_verifierAddress], "Verifier not registered");
        
        verifiers[_verifierAddress].isActive = true;
        
        emit VerifierAdded(_verifierAddress, verifiers[_verifierAddress].institutionName, block.timestamp);
    }

    /**
     * @dev Get student information
     * @param _studentAddress Address of the student
     * @return name Student's full name
     * @return email Student's email address
     * @return institution Student's institution
     * @return studentId Student's ID
     * @return isVerified Verification status
     * @return createdAt Registration timestamp
     * @return documentHash IPFS document hash
     * @return verifiedBy Address of verifier
     * @return verifiedAt Verification timestamp
     */
    function getStudent(address _studentAddress) external view returns (
        string memory name,
        string memory email,
        string memory institution,
        string memory studentId,
        bool isVerified,
        uint256 createdAt,
        string memory documentHash,
        address verifiedBy,
        uint256 verifiedAt
    ) {
        Student memory student = students[_studentAddress];
        return (
            student.name,
            student.email,
            student.institution,
            student.studentId,
            student.isVerified,
            student.createdAt,
            student.documentHash,
            student.verifiedBy,
            student.verifiedAt
        );
    }

    /**
     * @dev Get verifier information
     * @param _verifierAddress Address of the verifier
     * @return institutionName Name of the institution
     * @return isActive Active status of verifier
     * @return registeredAt Registration timestamp
     * @return verificationCount Number of verifications performed
     */
    function getVerifier(address _verifierAddress) external view returns (
        string memory institutionName,
        bool isActive,
        uint256 registeredAt,
        uint256 verificationCount
    ) {
        Verifier memory verifier = verifiers[_verifierAddress];
        return (
            verifier.institutionName,
            verifier.isActive,
            verifier.registeredAt,
            verifier.verificationCount
        );
    }

    /**
     * @dev Check if an address is a registered and active verifier
     * @param _address Address to check
     * @return bool indicating if the address is an active verifier
     */
    function isActiveVerifier(address _address) external view returns (bool) {
        return isRegisteredVerifier[_address] && verifiers[_address].isActive;
    }

    /**
     * @dev Transfer admin rights
     * @param _newAdmin Address of the new admin
     */
    function transferAdmin(address _newAdmin) external onlyAdmin {
        require(_newAdmin != address(0), "Invalid admin address");
        admin = _newAdmin;
    }
}
