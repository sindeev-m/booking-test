import { HttpException, HttpStatus } from '@nestjs/common'
import { AxiosError, isAxiosError } from 'axios'



export const handleAxiosError = (error: any): HttpException => {

    if (!isAxiosError(error)) {
        return new HttpException('Внутренняя ошибка сервера', HttpStatus.INTERNAL_SERVER_ERROR)
    }

    const axiosError = error as AxiosError
    
    if (axiosError.code === 'ECONNABORTED' || axiosError.code === 'ETIMEDOUT') {
        return new HttpException(
            'Время ожидания истекло - сервер не ответил',
            HttpStatus.REQUEST_TIMEOUT
        )
    }

    if (axiosError.code === 'ECONNREFUSED' || axiosError.code === 'ENOTFOUND') {
        return new HttpException(
            'Сервис недоступен',
            HttpStatus.SERVICE_UNAVAILABLE
        )
    }

    if (axiosError.response) {
        const status = axiosError.response.status || HttpStatus.INTERNAL_SERVER_ERROR
        const responseData = axiosError.response.data as any
        const message = responseData?.message || responseData?.error || axiosError.message

        return new HttpException(
            {
                statusCode: status,
                message
            },
            status
        )
    }

    if (axiosError.request) {
        return new HttpException(
            'Bad gateway - нет ответа от сервиса',
            HttpStatus.BAD_GATEWAY
        )
    }

    return new HttpException(
        'Внутренняя ошибка сервера',
        HttpStatus.INTERNAL_SERVER_ERROR
    )

}