import React from "react";
import Header from "./components/header";
import Time from "./components/schedule";
import CallToAction from "./components/call to action";
import Footer from "./components/footer";

function App() {
    return (
        <div>
            <Header />
            <Time />
            <CallToAction />
            <Footer />
        </div>
    );
}

export default App;