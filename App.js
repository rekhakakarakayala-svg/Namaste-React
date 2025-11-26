/***
 *<div id="parent">
   <div id="child">
   <h1> Iam H1 Tag</h1>
   <h2> Iam H2 Tag</h2>  // we create of aary of childrenf
   </div>
   <div id="child2">
   <h1> Iam H1 Tag</h1>
   <h2> Iam H2 Tag</h2>  // we create of aary of childrenf
   </div>
 </div>
ReactElement(Object=>HTML(Browser understands))
 *
  */ 
 import React from "react";
 import ReactDOM from "react-dom/clinent";

//React.createElement =>object =>HTML Element(render)
 const heading = React.createElement("h1", {id:"heading"}, "Naaste React!");
 
 const root= ReactDOM.creaateRoot(document.getElementById("root"));


root.render("heading")