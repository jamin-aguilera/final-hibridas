import { call } from "./api.service"

export function login (usuario){
    return call("/users/login", "POST", usuario)
}

export function register(usuario){
    return call("/users/register", "POST", usuario)
}