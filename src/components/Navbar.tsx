
export const Navbar = () => {
    return (
        <nav className="flex justify-around py-4 items-center bg-background text-text border-b border-gray-200 dark:border-gray-800">
            <div>
                <h1>Logo</h1>
            </div>
            <div className="flex gap-24">
                <a href="#">Home</a>
                <a href="#">About</a>
                <a href="#">Contact</a>
            </div>
            <div className="flex gap-4">
                <button className="colored transition-all px-4 py-2 rounded-full">
                    Cadastrar
                </button>
                <button className="transition-all px-4 py-2 rounded-full">
                    Login
                </button>
            </div>
        </nav>
    )
}