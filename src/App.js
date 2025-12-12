import { useState } from 'react';


export default function MyApp() {
    const [count, setCount] = useState(0);
    const [increment, setIncrement] = useState(1);
    const [upgradeUsed, setUpgradeUsed] = useState(false);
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

    //Monkey Counter
    function ButtonText({count}) {
        if (count === 1) {
            return (<>
                <button onClick={handleClick}>{count} monkey</button>
            </>);
        } else {
            return (<>
                <button onClick={handleClick}>{count} monkeys</button>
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
                    <h1>MONKEY SHOP!!!</h1>


                    {count >= 50 && !upgradeUsed && (
                        <button className="shopButton" onClick={() => {
                            setCount(count - 50);
                            setIncrement(2);
                            setUpgradeUsed(true);
                        }}>
                            Click Upgrade (+1/click)
                        </button>
                    )}



                    {count >= 25 && !upgradeUsed && !auto && (
                        <button className="shopButton" onClick={() => {
                            setCount(count => count - 25);
                            startAutoClicker();}}>
                            Monkey Auto Clicker (1/s)
                        </button>
                    )}

                </div>
            </>
        );
}