import { fileURLToPath } from 'node:url'
import path from 'node:path'
import fs from 'node:fs'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const deleteFile = async (folderPath) => {
    try {
        const projectRoot = path.resolve(__dirname, '../../')
        const imagePath = path.join(projectRoot, folderPath)
        if (!fs.existsSync(imagePath)) return

        await fs.promises.rm(imagePath, { force: true })
    } catch (error) {
        console.error('deleteFile error:', error.message)
    }
}

export { deleteFile }