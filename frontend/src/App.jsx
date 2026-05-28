import { useEffect, useState } from "react";
import axios from "axios";

function App() {

    const [line1, setLine1] = useState([]);
    const [line2, setLine2] = useState([]);
    const [line3, setLine3] = useState([]);

    // =========================
    // FETCH DATA
    // =========================
    useEffect(() => {

        fetchAllData();

        const interval = setInterval(() => {

            fetchAllData();

        }, 3000);

        return () => clearInterval(interval);

    }, []);

    // =========================
    // FETCH ALL LINES
    // =========================
    const fetchAllData = async () => {

        try {

            const [
                res1,
                res2,
                res3
            ] = await Promise.all([

                axios.get("http://localhost:5000/api/telemetry/1"),

                axios.get("http://localhost:5000/api/telemetry/2"),

                axios.get("http://localhost:5000/api/telemetry/3")

            ]);

            setLine1(res1.data.data || []);
            setLine2(res2.data.data || []);
            setLine3(res3.data.data || []);

        } catch (err) {

            console.log(err);

        }
    };

    // =========================
    // FORMAT TAG
    // =========================
    const formatTag = (tag) => {

        return tag
            .split(".")
            .pop()
            ?.replaceAll("_", " ");
    };

    // =========================
    // RENDER TABLE
    // =========================
    const renderTable = (title, data, color) => {

        return (

            <div className="bg-gray-800 rounded-2xl p-6 shadow-lg">

                <h2 className={`text-3xl font-bold mb-6 ${color}`}>

                    {title}

                </h2>

                <div className="overflow-auto max-h-[500px]">

                    <table className="w-full">

                        <thead>

                            <tr className="border-b border-gray-600">

                                <th className="p-3 text-left">
                                    TAG NAME
                                </th>

                                <th className="p-3 text-left">
                                    VALUE
                                </th>

                                <th className="p-3 text-left">
                                    TIMESTAMP
                                </th>

                            </tr>

                        </thead>

                        <tbody>

                            {data.map((item, index) => (

                                <tr
                                    key={index}
                                    className="border-b border-gray-700 hover:bg-gray-700"
                                >

                                    <td className="p-3 text-cyan-300">

                                        {formatTag(item.tag_name)}

                                    </td>

                                    <td className="p-3 text-xl font-bold">

                                        {item.value ?? "NULL"}

                                    </td>

                                    <td className="p-3 text-gray-400">

                                        {item.timestamp}

                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>

            </div>
        );
    };

    return (

        <div className="min-h-screen bg-gray-900 text-white p-8">

            {/* HEADER */}
            <h1 className="text-5xl font-bold text-center mb-10 text-cyan-400">

                WEB SCADA SYSTEM

            </h1>

            {/* LINE 1 */}
            {renderTable(
                "LINE 1",
                line1,
                "text-green-400"
            )}

            {/* SPACE */}
            <div className="h-10"></div>

            {/* LINE 2 */}
            {renderTable(
                "LINE 2",
                line2,
                "text-yellow-400"
            )}

            {/* SPACE */}
            <div className="h-10"></div>

            {/* LINE 3 */}
            {renderTable(
                "LINE 3",
                line3,
                "text-pink-400"
            )}

        </div>
    );
}

export default App;