import { useState } from 'react';


export default function MyApp() {
    const [count, setCount] = useState(0);
    const [increment, setIncrement] = useState(1);
    const [particles, setParticles] = useState([]);

    //Monkey Shop Const
    const [upgradeA, setUpgradeA] = useState(false);
    const [upgradeB, setUpgradeB] = useState(false);
    const [auto, setAuto] = useState(false);



    //Clicking
    function handleClick() {
        setCount(count + increment);
    }

    //Auto-Clicker
    let intervalId = null;

    const startAutoClicker = () => {
        if (auto) return;
        setAuto(true);

        intervalId = setInterval(() => {
            setCount(count => count + 1);
        }, 1000);
    };

    //Monkey Particles
    function spawnParticle(x, y) {
        const id = Date.now() + Math.random(); // unique ID

        setParticles(prev => [...prev, { id, x, y }]);

        // remove particle after animation
        setTimeout(() => {
            setParticles(prev => prev.filter(p => p.id !== id));
        }, 500);
    }


    //Monkey Counter
    function ButtonText({count}) {
        if (count === 1) {
            return (<>
            {particles.map(p => (
                <img
                    key={p.id}
                    src="/monkey.png"
                    alt=""
                    style={{
                        position: "absolute",
                        left: p.x - 25,
                        top: p.y - 25,
                        width: "50px",
                        height: "50px",
                        pointerEvents: "none",
                        animation: "floatUp 0.75s ease-out",
                        zIndex: 9999,
                    }}
                />
            ))}
                <button onClick={(e) => {
                    handleClick();
                    spawnParticle(e.clientX, e.clientY);
                }}>{count} monkey</button>
            </>);
        } else {
            return (<>
            {particles.map(p => (
                <img
                    key={p.id}
                    src="/monkey.png"
                    alt=""
                    style={{
                        position: "absolute",
                        left: p.x - 25,
                        top: p.y - 25,
                        width: "50px",
                        height: "50px",
                        pointerEvents: "none",
                        animation: "floatUp 0.75s ease-out",
                        zIndex: 9999,
                    }}
                />
            ))}
                <button onClick={(e) => {
                    handleClick();
                    spawnParticle(e.clientX, e.clientY);
                }}>{count} monkeys</button>
            </>);
        }
    }

    //Monkey Face Changes
    function MonkeyFace() {
        if (count >= 400) {
            return (<>
                <img src="bunda.png" alt="beautiful image of a monkey"/>
            </>);
        }
        else if (300 <= count) {
            return (<>
                <img src="joymonkey.gif" alt="beautiful image of a monkey"/>
            </>);
        }
        else if (250 <= count) {
            return (<>
                <img src="monkeyspin.gif" alt="beautiful image of a monkey"/>
            </>);
        }
        else if (200 <= count) {
            return (<>
                <img src="victorymonkey.gif" alt="beautiful image of a monkey"/>
            </>);
        }
        else if (150 <= count) {
            return (<>
                <img src="monkeyspin.gif" alt="beautiful image of a monkey"/>
            </>);
        }
        else if (100 <= count) {
            return (<>
                <img src="smilemonkey.jpg" alt="beautiful image of a monkey"/>
            </>);
        }
        else if (50 <= count) {
            return (<>
                <img src="monkey.jpg" alt="beautiful image of a monkey"/>
            </>);
        }
        else {
            return (<>
                <img src="neutralmonkey.jpg" alt="beautiful image of a monkey"/>
            </>);
        }
    }


    return (
            <>
                <h1>MONKEY CLICKER!!!!</h1>
                <div className="monkeyFace">
                    <MonkeyFace/>
                    <br/>
                    <ButtonText count={count}/>
                </div>
                <div className="monkeyShop">
                    <h1 className="shopTitle">MONKEY SHOP!!!</h1>


                    {count >= 10 && !upgradeA && (
                        <button className="shopButton" onClick={() => {
                            setCount(count - 10);
                            setIncrement(increment + 1);
                            setUpgradeA(true);
                        }}>
                            10 -- Click Upgrade (+1/click)

                        </button>
                    )}

                    {count >= 25 && !upgradeB && (
                        <button className="shopButton" onClick={() => {
                            setCount(count - 25);
                            setIncrement(increment * 2);
                            setUpgradeB(true);
                        }}>
                            25 -- Click Upgrade 2 (x2/Clicks)

                        </button>
                    )}


                    {count >= 50 && !auto && (
                        <button className="shopButton" onClick={() => {
                            setCount(count => count - 50);
                            startAutoClicker();}}>
                            50 -- Monkey Auto Clicker (1/s)
                        </button>
                    )}

                </div>
            </>
        );
}