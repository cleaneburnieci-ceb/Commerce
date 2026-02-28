"use client"
import { signIn } from "@/lib/auth-client"
import { useState } from "react"
import { useRouter } from "next/navigation"

export default function Page() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const router = useRouter()

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        await signIn.email({
            email,
            password,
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
                    <h2 className="card-title justify-center text-2xl font-bold mb-4">Connexion</h2>
                    <form onSubmit={handleSubmit} className="space-y-4">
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
                            <button type="submit" className="btn btn-primary w-full">Se connecter</button>
                        </div>
                    </form>
                    <div className="text-center mt-4">
                        <span className="text-sm">Pas encore de compte ? </span>
                        <a href="/sign-up" className="link link-primary text-sm">S&apos;inscrire</a>
                    </div>
                </div>
            </div>
        </div>
    )
}
