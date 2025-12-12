import { spawn } from "node:child_process"
import fs from "node:fs"
import { fileURLToPath } from "node:url"
import path from "node:path"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const backendFolder = "server"
const frontendFolder = "client"
const packageManager = "pnpm"
const isDestruct = false

// ANSI Color Codes
const colors = {
    reset: "\x1b[0m",
    bright: "\x1b[1m",
    dim: "\x1b[2m",
    green: "\x1b[32m",
    cyan: "\x1b[36m",
    red: "\x1b[31m",
    yellow: "\x1b[33m",
    blue: "\x1b[34m",
}

// Spinner Frames
const frames = ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"]

/**
 * Runs a command with a spinner and attractive output
 * @param {string} label - The label to show next to the spinner
 * @param {string} command - The command to run
 * @param {string[]} args - Arguments for the command
 * @param {string} cwd - Current working directory options
 */
function runStep(label, command, args, cwd) {
    return new Promise((resolve, reject) => {
        let i = 0
        let isRunning = true

        // Start Spinner
        process.stdout.write(`\r${colors.cyan}${frames[0]}${colors.reset} ${label}...`)
        const timer = setInterval(() => {
            if (isRunning) {
                process.stdout.write(
                    `\r${colors.cyan}${frames[(i = (i + 1) % frames.length)]}${colors.reset} ${label}...`
                )
            }
        }, 80)

        const child = spawn(command, args, {
            cwd: cwd ? path.join(__dirname, cwd) : __dirname,
            shell: true,
            stdio: "ignore", // Hide output to keep it clean
        })

        child.on("close", (code) => {
            isRunning = false
            clearInterval(timer)
            if (code === 0) {
                process.stdout.write(`\r${colors.green}✔${colors.reset} ${label}     \n`)
                resolve()
            } else {
                process.stdout.write(`\r${colors.red}✖${colors.reset} ${label} failed\n`)
                reject(new Error(`Command failed with code ${code}`))
            }
        })

        child.on("error", (err) => {
            isRunning = false
            clearInterval(timer)
            process.stdout.write(`\r${colors.red}✖${colors.reset} ${label} failed\n`)
            reject(err)
        })
    })
}

async function main() {
    console.log(`\n${colors.bright}${colors.blue}🚀 Starting Project Setup...${colors.reset}\n`)

    try {
        // Backend
        await runStep(
            "Installing Server Dependencies",
            packageManager,
            ["install"],
            backendFolder
        )
        await runStep(
            "Configuring Server Environment",
            "cp",
            ["sample.env", ".env"],
            backendFolder
        )

        // Frontend
        await runStep(
            "Installing Client Dependencies",
            packageManager,
            ["install"],
            frontendFolder
        )
        await runStep(
            "Configuring Client Environment",
            "cp",
            ["sample.env", ".env"],
            frontendFolder
        )

        console.log(`\n${colors.green}${colors.bright}✨ Setup Complete!${colors.reset}\n`)

        // Self destruct
        try {
            if (isDestruct) fs.unlinkSync(__filename)
            else console.log('Destruct');
        } catch (err) {
            console.warn(`${colors.yellow}Could not delete setup script.${colors.reset}`)
        }

        console.log(
            `${colors.dim}To start the application, run:${colors.reset}\n`
        )
        console.log(
            `  ${colors.cyan}cd ${backendFolder} && ${packageManager} run dev${colors.reset}\n`
        )
    } catch (error) {
        console.error(`\n${colors.red}Setup failed: ${error.message}${colors.reset}`)
        process.exit(1)
    }
}

main()