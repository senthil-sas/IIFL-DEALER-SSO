declare module "crypto-js" {
    // AES
    export const AES: {
        encrypt(message: string, secret: string): CipherParams;
        decrypt(ciphertext: CipherParams | string, secret: string): WordArray;
    };

    // Hashes
    export function SHA256(message: string): WordArray;
    export function MD5(message: string): WordArray;
    export function SHA1(message: string): WordArray;
    export function SHA512(message: string): WordArray;

    // HMAC
    export function HmacSHA256(message: string, secret: string): WordArray;
    export function HmacSHA1(message: string, secret: string): WordArray;

    // Encoders
    export const enc: {
        Utf8: Encoder;
        Base64: Encoder;
        Hex: Encoder;
    };

    // Common crypto-js types
    export interface CipherParams {
        ciphertext: WordArray;
        [key: string]: any;
    }

    export interface WordArray {
        words: number[];
        sigBytes: number;
        toString(encoder?: Encoder): string;
    }

    export interface Encoder {
        parse(str: string): WordArray;
        stringify(wordArray: WordArray): string;
    }

    const _default: any;
    export default _default;
}
