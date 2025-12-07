import React, { useState, useEffect, useRef } from 'react';

const ConsoleInterface = ({ output, onInput }) => {
    const [inputVal, setInputVal] = useState("");
    const endRef = useRef(null);

    useEffect(() => {
        endRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [output]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (inputVal.trim()) {
            onInput(inputVal);
            setInputVal("");
        }
    };

    return (
        <div className="flex flex-col h-screen w-full bg-[#1e1e2e] text-[#cdd6f4] font-mono p-6 overflow-hidden">
            <div className="flex-1 overflow-y-auto mb-4 scrollbar-hide space-y-2">
                {output.map((line, i) => (
                    <div key={i} className={`whitespace-pre-wrap leading-relaxed ${line.startsWith('[') ? 'text-[#f5c2e7]' : ''}`}>
                        {line}
                    </div>
                ))}
                <div ref={endRef} />
            </div>

            <form onSubmit={handleSubmit} className="flex items-center border-t border-[#cdd6f4] pt-4">
                <span className="mr-2 text-[#fab387]">guest@quizmaster:~$</span>
                <input
                    type="text"
                    value={inputVal}
                    onChange={(e) => setInputVal(e.target.value)}
                    className="flex-1 bg-transparent outline-none border-none text-[#a6e3a1]"
                    autoFocus
                />
            </form>
        </div>
    );
};

export default ConsoleInterface;
