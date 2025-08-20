
const order =  {
    "()": /(\((.*?)\))/g,
    "^": /(?<base>\-?\d+\.?\d+?)\^(?<expo>\d+\.?\d+?)/g,
    "*": /(\*)/g,
    "/": /(\/)/g,
    "+": /(\+)/g,
    "-": /(\-)/g
};

function evaluteExpression(testTable) {
    let resultTable;

    testTable = testTable.map(
        (element) => {
            if (order["^"].test(element)) {
                let match = order["^"].exec(element);
                const base = parseFloat(match.groups.base);
                const expo = parseFloat(match.groups.expo);
                return base ** expo;
            }
            return element;
        }
    );

    if (testTable.length > 1) {
        for (let i = 0; i < testTable.length; i++) {
            if (order["*"].test(testTable[i])) {
                if (testTable[i + 1] == "-") {
                    const group1 = parseFloat(testTable[i - 1]);
                    const group2 = parseFloat(testTable[i + 2]);
                    const result = group1 * (-1 * group2);
                    testTable.splice(i - 1, 4, result);
                    i -= 3;
                } else {
                    const group1 = parseFloat(testTable[i - 1]);
                    const group2 = parseFloat(testTable[i + 1]);
                    const result = group1 * group2;
                    testTable.splice(i - 1, 3, result);
                    i -= 2;
                }
            } else if (order["/"].test(testTable[i])) {
                if (testTable[i + 1] == "-") {
                    const group1 = parseFloat(testTable[i - 1]);
                    const group2 = parseFloat(testTable[i + 2]);
                    const result = group1 / (-1 * group2);
                    testTable.splice(i - 1, 4, result);
                    i -= 3;
                } else {
                    const group1 = parseFloat(testTable[i - 1]);
                    const group2 = parseFloat(testTable[i + 1]);
                    const result = group1 / group2;
                    testTable.splice(i - 1, 3, result);
                    i -= 2;
                }
            }
        }
    } else {
        return testTable;
    }

    if (testTable.length > 1) {
        for (let i = 0; i < testTable.length; i++) {
            if (order["+"].test(testTable[i])) {
                if (testTable[i + 1] == "-") {
                    const group1 = parseFloat(testTable[i - 1]);
                    const group2 = parseFloat(testTable[i + 2]);
                    const result = group1 + (-1 * group2);
                    testTable.splice(i - 1, 4, result);
                    i -= 3;
                } else {
                    const group1 = parseFloat(testTable[i - 1]);
                    const group2 = parseFloat(testTable[i + 1]);
                    const result = group1 + group2;
                    testTable.splice(i - 1, 3, result);
                    i -= 2;
                }
            } else if (order["-"].test(testTable[i])) {
                if (testTable[i + 1] == "-") {
                    const group1 = parseFloat(testTable[i - 1]);
                    const group2 = parseFloat(testTable[i + 2]);
                    const result = group1 - (-1 * group2);
                    testTable.splice(i - 1, 4, result);
                    i -= 3;
                } else {
                    const group1 = parseFloat(testTable[i - 1]);
                    const group2 = parseFloat(testTable[i + 1]);
                    const result = group1 - group2;
                    testTable.splice(i - 1, 3, result);
                    i -= 2;
                }
            }
        }
    } else {
        return testTable;
    }

    resultTable = String(testTable[0]);
    return resultTable;
}

function Header() {
    return (
        <>
            <h1>JavaScript Calculator</h1>
        </>
    );
}

function Footer() {
    return (
        <>
            <p>made by Améluc A.</p>
        </>
    );
}

function CalculatorButton({id, element, processEntry}) {
    return (
        <>
            <button id={id} onClick={processEntry}>{element}</button>
        </>
    );
}

function Calculator() {
    const [equation, setEquation] = React.useState([])
    const [input, setInput] = React.useState("0");

    function handleClear() {
        setEquation([]);
        setInput("0");
    }
    function handleEquals() {
        const updatedEquation = [...equation, input];
        const result = evaluteExpression(updatedEquation);
        setEquation([]);
        setInput(result);
    }
    function handleNumber(number) {
        if (number === "." && input.includes(".")) {
            return;
        }
        setInput( prevInput => prevInput === "0" ? number : prevInput + number );
    }

    function handleOperator(operator) {
        setEquation(
            (prevEquation) => {
                if (input == "0" && /[\+\*\/\-]/.test(prevEquation[prevEquation.length - 1])) {
                    if (operator == "-") {
                        return [...prevEquation, operator]
                    } else if (
                        prevEquation[prevEquation.length - 1] == "-"
                        && /[\+\*\/\-]/.test(prevEquation[prevEquation.length - 2])
                        && operator != "-"
                        ) {
                            return [...prevEquation.slice(0, -2), operator]
                    } else {
                        return [...prevEquation.slice(0, -1), operator];
                    };
                } else {
                    return [...prevEquation, input, operator]
                };
            }
        );
        setInput("0");
    }

    return (
        <>
            <div id="display">{input}</div>
            <div className="button-column first-column">
                <div className="button-row fifth-row">
                    {/* <CalculatorButton id={"percentage"} element={"%"} processEntry={} /> */}
                    <CalculatorButton id={"divide"} element={"/"} processEntry={() => { handleOperator("/") }} />
                    <CalculatorButton id={"multiply"} element={"*"} processEntry={() => { handleOperator("*") }} />
                </div>
                <div className="button-row fourth-row">
                    <CalculatorButton id={"seven"} element={"7"} processEntry={() => { handleNumber("7") }} />
                    <CalculatorButton id={"eight"} element={"8"} processEntry={() => { handleNumber("8") }} />
                    <CalculatorButton id={"nine"} element={"9"} processEntry={() => { handleNumber("9") }} />
                </div>
                <div className="button-row third-row">
                    <CalculatorButton id={"four"} element={"4"} processEntry={() => { handleNumber("4") }} />
                    <CalculatorButton id={"five"} element={"5"} processEntry={() => { handleNumber("5") }} />
                    <CalculatorButton id={"six"} element={"6"} processEntry={() => { handleNumber("6") }} />
                </div>
                <div className="button-row second-row">
                    <CalculatorButton id={"one"} element={"1"} processEntry={() => { handleNumber("1") }} />
                    <CalculatorButton id={"two"} element={"2"} processEntry={() => { handleNumber("2") }} />
                    <CalculatorButton id={"three"} element={"3"} processEntry={() => { handleNumber("3") }} />
                </div>
                <div className="button-row first-row">
                    <CalculatorButton id={"zero"} element={"0"} processEntry={() => { handleNumber("0") }} />
                    <CalculatorButton id={"decimal"} element={"."} processEntry={() => { handleNumber(".") }} />
                </div>
            </div>
            <div className="button-column second-column">
                <CalculatorButton id={"clear"} element={"AC"} processEntry={handleClear} />
                <CalculatorButton id={"subtract"} element={"-"} processEntry={() => { handleOperator("-") }} />
                <CalculatorButton id={"add"} element={"+"} processEntry={() => { handleOperator("+") }} />
                <CalculatorButton id={"equals"} element={"="} processEntry={handleEquals} />
            </div>
        </>
    );
}

function App() {
    return (
        <>
            <Header />
            <Calculator />
            <Footer />
        </>
    );
}

const root = ReactDOM.createRoot(document.querySelector("#root"));
root.render(<App />);
