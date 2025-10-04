import React, { Component } from "react";
import { render } from "react-dom";


function fixTopDiv() {
    var element = window.document.getElementById("topDiv");
    window.addEventListener('scroll', (event) => {
        element.style.top = "0px";
        element.style.position = "fixed";
        console.log(element.scrollTop);
        });
        console.log('scrolling');
}

export default class App extends Component {
    constructor(props){
        super(props);
        <fixTopDiv />
    }
}

<App />
