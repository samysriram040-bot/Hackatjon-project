import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    // For demo purposes, generate a sample IPFS hash
    // In production, you would upload to IPFS using services like Pinata, Infura, or web3.storage
    const sampleHash = `Qm${Math.random().toString(36).substring(2, 15)}${Math.random().toString(36).substring(2, 15)}`;

    console.log(`File uploaded: ${file.name} (${file.size} bytes)`);
    console.log(`Generated IPFS hash: ${sampleHash}`);

    // Simulate upload delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    return NextResponse.json({ 
      hash: sampleHash,
      filename: file.name,
      size: file.size
    });

  } catch (error) {
    console.error('Error in upload API:', error);
    return NextResponse.json(
      { error: 'Failed to upload file' },
      { status: 500 }
    );
  }
}

export const config = {
  api: {
    bodyParser: false,
  },
};
