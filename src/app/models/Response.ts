export interface Response<T> {
    dados: T,
    mensagem: string,
    success: boolean
}