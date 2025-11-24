
// Convert Byte Array to Base64
// function bytesToBase64(bytes: Uint8Array<ArrayBuffer>) {
//     return btoa(String.fromCharCode(...bytes));
// }

function bytesToBase64(bytes: Uint8Array): string {
    return btoa(String.fromCharCode(...bytes));
}

// Import RSA Public Key (X.509 Format)
async function importPublicKey(serverPublicKeyString: any) {
    const forge = await import('node-forge'); // Dynamically load
    const publicKeyPem = `-----BEGIN PUBLIC KEY-----\n${serverPublicKeyString}\n-----END PUBLIC KEY-----`;
    return forge.pki.publicKeyFromPem(publicKeyPem);
}

// Import RSA Private Key (X.509 Format)
async function importPrivateKey(serverPrivateKeyString: any) {
    const forge = await import('node-forge'); // Dynamically load
    const publicKeyPem = `-----BEGIN PRIVATE KEY-----\n${serverPrivateKeyString}\n-----END PRIVATE KEY-----`;
    return forge.pki.privateKeyFromPem(publicKeyPem);
}
// AES-CBC Encryption
async function encryptAES(data: any, aesKey: any, iv: any) {
    const forge = await import('node-forge'); // Dynamically load
    const cipher = forge.cipher.createCipher("AES-CBC", aesKey);
    cipher.start({ iv });
    cipher.update(forge.util.createBuffer(data, "utf8"));
    cipher.finish();
    return cipher.output.getBytes();
}

// Encrypt AES Key using RSA (PKCS1Padding)
function encryptRSA(aesKey: any, serverPublicKey: { encrypt: (arg0: any, arg1: string) => any; }) {
    return serverPublicKey.encrypt(aesKey, "RSAES-PKCS1-V1_5");
}

// 🔥 **Encryption Process (Matching Java)**
async function clientSideEncryption(data: any, serverPublicKeyString: any, clientPublicKeyString: any) {
    const forge = await import('node-forge'); // Dynamically load
    // Import RSA Public Key
    const serverPublicKey:any = importPublicKey(serverPublicKeyString);

    // Generate AES Key (256-bit)
    const aesKey = forge.random.getBytesSync(32);  // 256-bit AES key
    const iv = forge.random.getBytesSync(16);  // 16-byte IV

    // Encrypt Data using AES
    const encryptedData = await encryptAES(data, aesKey, iv);

    // Encrypt AES Key using RSA
    const encryptedAesKey = encryptRSA(aesKey, await serverPublicKey);

    // Format output like Java
    const clientPublicKeyBytes = new TextEncoder().encode(clientPublicKeyString);
    const ivBytes = new Uint8Array(iv.split("").map((c: string) => c.charCodeAt(0)));
    const encryptedAesKeyBytes = new Uint8Array(encryptedAesKey.split("").map((c: string) => c.charCodeAt(0)));
    const encryptedDataBytes = new Uint8Array(encryptedData.split("").map((c: string) => c.charCodeAt(0)));

    const buffer = new Uint8Array(
        4 + clientPublicKeyBytes.length +
        4 + ivBytes.length +
        4 + encryptedAesKeyBytes.length +
        encryptedDataBytes.length
    );

    let offset = 0;

    // Append Client Public Key
    buffer.set([(clientPublicKeyBytes.length >>> 24) & 0xff, (clientPublicKeyBytes.length >>> 16) & 0xff, (clientPublicKeyBytes.length >>> 8) & 0xff, clientPublicKeyBytes.length & 0xff], offset);
    offset += 4;
    buffer.set(clientPublicKeyBytes, offset);
    offset += clientPublicKeyBytes.length;

    // Append IV
    buffer.set([(ivBytes.length >>> 24) & 0xff, (ivBytes.length >>> 16) & 0xff, (ivBytes.length >>> 8) & 0xff, ivBytes.length & 0xff], offset);
    offset += 4;
    buffer.set(ivBytes, offset);
    offset += ivBytes.length;

    // Append Encrypted AES Key
    buffer.set([(encryptedAesKeyBytes.length >>> 24) & 0xff, (encryptedAesKeyBytes.length >>> 16) & 0xff, (encryptedAesKeyBytes.length >>> 8) & 0xff, encryptedAesKeyBytes.length & 0xff], offset);
    offset += 4;
    buffer.set(encryptedAesKeyBytes, offset);
    offset += encryptedAesKeyBytes.length;

    // Append Encrypted Data
    buffer.set(encryptedDataBytes, offset);

    return bytesToBase64(buffer);
}
/********* Client Encryption End ********/  

// Decryption function
async function simulateClientDecryption(encryptedData: any, privateKeyString: any) {
    const forge = await import('node-forge'); // Dynamically load
    // Convert PEM private key to forge key
    const privateKey =importPrivateKey(privateKeyString);

    // Decode base64
    const encryptedBytes = forge.util.decode64(encryptedData);
    const byteBuffer = forge.util.createBuffer(encryptedBytes);

    // Read the packet format
    const serverPublicKeyLength = byteBuffer.getInt32();
     byteBuffer.getBytes(serverPublicKeyLength);

    const ivLength = byteBuffer.getInt32();
    const iv = byteBuffer.getBytes(ivLength);

    const encryptedAesKeyLength = byteBuffer.getInt32();
    const encryptedAesKey = byteBuffer.getBytes(encryptedAesKeyLength);

    const encryptedContent = byteBuffer.getBytes();

    // Decrypt AES key with RSA private key
    const aesKey = (await privateKey).decrypt(encryptedAesKey, 'RSAES-PKCS1-V1_5');

    // Decrypt content with AES
    const decipher = forge.cipher.createDecipher('AES-CBC', aesKey);
    decipher.start({ iv });
    decipher.update(forge.util.createBuffer(encryptedContent));
    decipher.finish();
    return decipher.output.data;
}

// Generate RSA Key Pair
async function generateKeyPair() {
    const keyPair = await window.crypto.subtle.generateKey(
        {
            name: "RSA-OAEP",
            modulusLength: 2048,
            publicExponent: new Uint8Array([1, 0, 1]),
            hash: "SHA-256",
        },
        true,
        ["encrypt", "decrypt"]
    );
  
    const publicKey = await window.crypto.subtle.exportKey("spki", keyPair.publicKey);
    const privateKey = await window.crypto.subtle.exportKey("pkcs8", keyPair.privateKey);
  
    const publicKeyBase64 = arrayBufferToBase64(publicKey);
    const privateKeyBase64 = arrayBufferToBase64(privateKey);
  
    return { publicKeyBase64, privateKeyBase64 };
  }

  function arrayBufferToBase64(buffer: ArrayBuffer): string {
    const bytes = new Uint8Array(buffer);
    let binary = '';
    for (let i = 0; i < bytes.byteLength; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
  }
const clientForge= {
    clientSideEncryption: clientSideEncryption,
    simulateClientDecryption:simulateClientDecryption,
    generateKeyPair: generateKeyPair
}
 
 export default clientForge