import { Request, Response } from 'express';

function sendEmail(req: Request, res: Response) {
    const {
        email,
        firstName,
        lastName
    } = req.body;

    const template = `
        Hello ${firstName} ${lastName}, your subscription was successful.
        Click here to access exclusive content.
    `;

    console.log(template)

    return res.status(200).send(template);
}

export {
    sendEmail
};