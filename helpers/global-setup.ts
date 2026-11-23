import {type FullConfig } from "@playwright/test";

export default async function globalSetup(config:FullConfig) {
console.log("Login the global setup file")
process.env.LOGIN_COKKIES = undefined
    
}