import React from 'react'
import Dashboard from './Dashboard'
import MyTasks from './MyTasks';
import Analytics from './Analytics';
import Settings from './Settings';

const Sidebar = (props) => {
    switch(props.selectedPage){
        case "Dashboard":
            return<Dashboard/>;
        case "My Tasks":
            return<MyTasks/>;
        case "Analytics":
            return<Analytics/>;
        case "Settings":
            return<Settings/>
        default:
            return null;
    }
}

export default Sidebar