import Mail from "../lib/Mail.js";

export default {
    key: "RegistrationMail",
    options: {
        delay: 5000,
        priority: 3
    },
    async handle({ data }){
        const { user } = data

        await Mail.sendMail({
        from: "Equipe do Redis <equipe@redis.com>",
        to: `${user.name} <${user.email}>`,
        subject: "Bem-vindo ao Redis!",
        html: `<p>Olá ${user.name}, seja bem-vindo ao Redis!</p>`
        })
    }

    
}