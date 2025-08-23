function sendEmail(req, res) {
    const {
        email,
        firstName,
        lastName
    } = req.body;

    const template = `Hello ${firstName} ${lastName}, your subscription was successful.\nClick here to access exclusive content.`;

    console.log(template)

    if(email.length === 0)
        return res.status(500).send('Internal Server Error');

    return res.status(200).send(template);
}

export {
    sendEmail
};