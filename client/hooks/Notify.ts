import { Notyf } from 'notyf'

interface NotifyData {
    success?: boolean
    message: string
    errors?: string[]
}

const Notify = (data: NotifyData) => {
    const notyf = new Notyf({
        duration: 2000,
        position: { x: 'right', y: 'bottom' },
        types: [
            { type: 'warning', background: 'orange', duration: 2000 },
            { type: 'info', background: 'lightblue', duration: 2000 }
        ]
    })
    
    switch (data.success) {
        case true:
            notyf.success(data.message)
            break;

        default:
            notyf.error(data.message)
            break;
    }
}

export default Notify