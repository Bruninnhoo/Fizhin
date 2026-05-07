import { Navbar } from "../components/Navbar";

export const Home = () => {
    return (
        <div>
            <Navbar />
            <div className="bg-background text-text p-4 h-[100vh] flex items-center justify-center">
                <h1 className="text-5xl font-bold">Home</h1>
            </div>
        </div>
    )
}