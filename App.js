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
 const parent=React.createElement("div",{id:"parent"},
 [React.createElement("div",{id:"child"},
        [React.createElement("h1",{},"Iam H1 Tag"),
            React.createElement("h2",{},"Iam H2 Tag")]),
            
            React.createElement("div",{id:"child2"},
        [React.createElement("h1",{},"Iam H1 Tag"),
            React.createElement("h2",{},"Iam H2 Tag")])]
    
);
 
 
 
 
 //const heading=React.createElement("h1",{ id: "heading"},"Hello World from React!");
 console.log(parent);//object
          const root=ReactDOM.createRoot(document.getElementById("header"));
          root.render(parent);