import express from "express"
import dotenv from "dotenv"
import routes from "./routes"
import { errorHandler } from "./middlewares/errorHandler"
import { requestLogger } from "./middlewares/logging"

dotenv.config()

const app = express()
app.use(express.json())
app.use(requestLogger)

app.use("/api", routes)

app.use(errorHandler)

const PORT = process.env.PORT || 3000
app.listen(PORT, () => console.log(`Server running on port ${PORT}`))
