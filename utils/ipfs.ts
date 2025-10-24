/**
 * IPFS Utility Functions
 * 
 * This file contains helper functions for interacting with IPFS
 * In production, you would use services like Pinata or Infura
 */

export const uploadToIPFS = async (file: File): Promise<string> => {
  try {
    const formData = new FormData();
    formData.append('file', file);

    const response = await fetch('/api/upload', {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      throw new Error('Upload failed');
    }

    const data = await response.json();
    return data.hash;
  } catch (error) {
    console.error('Error uploading to IPFS:', error);
    throw error;
  }
};

export const getIPFSUrl = (hash: string): string => {
  const gateway = process.env.NEXT_PUBLIC_IPFS_GATEWAY || 'https://ipfs.io/ipfs/';
  return `${gateway}${hash}`;
};

export const validateIPFSHash = (hash: string): boolean => {
  // Basic validation for IPFS CID
  return /^Qm[1-9A-HJ-NP-Za-km-z]{44}$/.test(hash);
};

/**
 * For production, integrate with Pinata:
 * 
 * import axios from 'axios';
 * 
 * const pinataApiKey = process.env.PINATA_API_KEY;
 * const pinataSecretApiKey = process.env.PINATA_SECRET_API_KEY;
 * 
 * export const uploadToPinata = async (file: File) => {
 *   const formData = new FormData();
 *   formData.append('file', file);
 * 
 *   const response = await axios.post(
 *     'https://api.pinata.cloud/pinning/pinFileToIPFS',
 *     formData,
 *     {
 *       headers: {
 *         'Content-Type': 'multipart/form-data',
 *         'pinata_api_key': pinataApiKey,
 *         'pinata_secret_api_key': pinataSecretApiKey,
 *       },
 *     }
 *   );
 * 
 *   return response.data.IpfsHash;
 * };
 */
