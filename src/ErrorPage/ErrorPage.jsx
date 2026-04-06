import React from 'react';

const ErrorPage = () => {
    return (
        <div className="flex h-screen w-full items-center justify-center bg-gray-100">
            <div className="text-center p-8 bg-white rounded-lg shadow-lg max-w-md">
                <h1 className="text-6xl font-bold text-red-500">404</h1>
                <h2 className="mt-4 text-2xl font-semibold text-gray-800">
                    Page Not Found
                </h2>
                <p className="mt-2 text-gray-600">
                    Oops! The page you’re looking for doesn’t exist or has been moved.
                </p>
                <div className="mt-6 flex justify-center gap-4">
                    <a
                        href="/"
                        className="px-4 py-2 bg-blue-600 text-white rounded-md shadow hover:bg-blue-700 transition"
                    >
                        Go Home
                    </a>
                    <a
                        href="/contact"
                        className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md shadow hover:bg-gray-300 transition"
                    >
                        Contact Support
                    </a>
                </div>
            </div>
        </div>
    );
};

export default ErrorPage;