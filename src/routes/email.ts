import { Router } from "express"
import { sendEmail } from "../controllers/EmailController"

const router = Router();

router.post('/', sendEmail);

export { router };