"use client"
import { signUp } from "@/lib/auth-client"
import { useState } from "react"
import { useRouter } from "next/navigation"

export default function Page() {
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const router = useRouter()

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        await signUp.email({
            email,
            password,
            name,
            callbackURL: "/"
        }, {
            onSuccess: () => {
                router.push("/")
            },
            onError: (ctx) => {
                alert(ctx.error.message)
            }
        })
    }

    return (
        <div className="flex h-screen w-full items-center justify-center bg-base-200">
            <div className="card w-96 bg-base-100 shadow-xl">
                <div className="card-body">
                    <h2 className="card-title justify-center text-2xl font-bold mb-4">Inscription</h2>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text">Nom complet</span>
                            </label>
                            <input type="text" placeholder="John Doe" className="input input-bordered w-full" value={name} onChange={(e) => setName(e.target.value)} required />
                        </div>
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text">Email</span>
                            </label>
                            <input type="email" placeholder="email@exemple.com" className="input input-bordered w-full" value={email} onChange={(e) => setEmail(e.target.value)} required />
                        </div>
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text">Mot de passe</span>
                            </label>
                            <input type="password" placeholder="Mot de passe" className="input input-bordered w-full" value={password} onChange={(e) => setPassword(e.target.value)} required />
                        </div>
                        <div className="form-control mt-6">
                            <button type="submit" className="btn btn-primary w-full">S&apos;inscrire</button>
                        </div>
                    </form>
                    <div className="text-center mt-4">
                        <span className="text-sm">Déjà un compte ? </span>
                        <a href="/sign-in" className="link link-primary text-sm">Se connecter</a>
                    </div>
                </div>
            </div>
        </div>
    )
}
