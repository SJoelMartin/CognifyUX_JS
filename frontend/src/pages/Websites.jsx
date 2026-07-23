import { useState } from "react";
import { createWebsite , getWebsites } from "../services/websiteService.js";
import { useContext } from "react";
import AuthContext from "../context/AuthContext";
import { useEffect } from "react";

function Websites() {
    const { token } = useContext(AuthContext);
    const [websiteName, setWebsiteName] = useState("");
    const [websites, setWebsites] = useState([]);
    const [loading, setLoading] = useState(false);
    const [showWebsites, setShowWebsites] = useState(false);
    const [message, setMessage] = useState("");

    const registerWebsite = async (e) => {
        e.preventDefault();
        try {
            setLoading(true);
            setMessage("");
            const response = await createWebsite(websiteName, token);
            setMessage(response.data.message || "Website Registered");
            setWebsiteName("");
        } catch (error) {
            setMessage(
                error.response?.data?.message || "Website registration failed"
            );
        } finally {
            setLoading(false);
        }
    };

    const fetchWebsites = async () => {
        try {
            setLoading(true);
            const response = await getWebsites(token);
            setWebsites(response.data);
            setShowWebsites(true);
        } catch (error) {
            setMessage(
                error.response?.data?.message || "Unable to fetch websites"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 flex justify-center items-start py-10">
        <div className="w-full max-w-3xl bg-white shadow-lg rounded-lg p-8">
            <h1 className="text-3xl font-bold text-center mb-8">
                Website Registration
            </h1>
            {message && (
            <div className="mb-4 p-3 rounded bg-blue-100 text-blue-700">
                {message}
            </div>
            )}
            <form onSubmit={registerWebsite} className="space-y-4">
            <div>
                <label className="block mb-2 font-medium">
                Website Name
                </label>
                <input
                    type="text"
                    placeholder="Enter website name"
                    value={websiteName}
                    onChange={(e) => setWebsiteName(e.target.value)}
                    required
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
                />
            </div>
            <button
                type="submit"
                disabled={loading}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg font-semibold"
            >
                {loading ? "Registering..." : "Register Website"}
            </button>
            </form>
            <div className="mt-6">
            <button
                onClick={fetchWebsites}
                className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg font-semibold"
            >
                View Registered Websites
            </button>
            </div>
            {showWebsites && (
            <div className="mt-8">
                <h2 className="text-xl font-semibold mb-4">
                Registered Websites
                </h2>
                {websites.length === 0 ? (
                <p className="text-gray-500">
                    No websites registered yet.
                </p>
                ) : (
                <div className="overflow-x-auto">
                    <table className="w-full border-collapse">
                    <thead>
                        <tr className="bg-gray-200">
                        <th className="border p-3 text-left">#</th>
                        <th className="border p-3 text-left">
                            Website Name
                        </th>
                        </tr>
                    </thead>
                    <tbody>
                        {websites.map((site, index) => (
                        <tr key={site._id}>
                            <td className="border p-3">
                            {index + 1}
                            </td>
                            <td className="border p-3">
                            {site.domain}
                            </td>
                        </tr>
                        ))}
                    </tbody>
                    </table>
                </div>
                )}
            </div>
            )}
        </div>
        </div>
    );
};

export default Websites;