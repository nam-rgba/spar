import reason from './res/reason-pharse.js'
import code from './res/status-code.js'

export interface ISuccessResponse {
  message?: string
  data: any
  statusCode?: number
}

export class SuccessResponse {
  public message?: string
  public data: any
  public statusCode?: number

  constructor({ message, statusCode, data }: ISuccessResponse) {
    this.message = message
    this.data = data
    this.statusCode = statusCode
  }

  send(res: any) {
    return res.status(this.statusCode).json({
      message: this.message,
      code: this.statusCode,
      data: this.data
    })
  }
}
export class CreatedResponse extends SuccessResponse {
  constructor(message: string = reason.CREATED, statusCode: number = code.CREATED, data: any = {}) {
    super({ data, message, statusCode })
  }
}

export class OKResponse extends SuccessResponse {
  constructor(message: string = reason.OK, statusCode: number = code.OK, data: any = {}) {
    super({ data, message, statusCode })
  }
}
