const isValidPAN = (pan: string): boolean =>  {
    if (pan.length !== 10) {
        return false;
    }
    const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]$/;
    return panRegex.test(pan);
}

const isValidEmail = (email: string): boolean => {
    const pattern = /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/;
    return pattern.test(email);
};

const isValidClientID = (clientID: string): boolean => {
    // Pattern for Client ID: Alphanumeric, 3-20 characters long
    const pattern = /^[a-zA-Z0-9]{3,20}$/;
    return pattern.test(clientID);
};

export { isValidPAN, isValidEmail, isValidClientID }