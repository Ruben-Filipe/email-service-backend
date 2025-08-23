import { sendEmail } from "../EmailController";

describe('Email Controller', () => {
    let request, response;

    beforeEach(() => {
        jest.clearAllMocks();

        request = {
            body: {}
        };

        response = {
            status: jest.fn().mockReturnThis(),
            send: jest.fn()
        };
    });

    test('Should send email successfully', () => {
        request.body = {
            email: 'test@mail.com',
            firstName: 'John',
            lastName: 'Hill'
        };

        const template = `Hello ${request.body.firstName} ${request.body.lastName}, your subscription was successful.\nClick here to access exclusive content.`;

        sendEmail(request, response);

        expect(response.status).toHaveBeenCalledTimes(1);
        expect(response.status).toHaveBeenCalledWith(200);
        expect(response.send).toHaveBeenCalledWith(template);
    });

    test('Should return error when not sent email', () => {
        request.body = {
            email: '',
            firstName: 'John',
            lastName: 'Hill'
        };

        sendEmail(request, response);

        expect(response.status).toHaveBeenCalledTimes(1);
        expect(response.status).toHaveBeenCalledWith(500);
        expect(response.send).toHaveBeenCalledWith('Internal Server Error');
    })
});