import "./Sidebar.css"


function Sidebar() {
    return (
        <aside className="sidebar">
            <button className="nav_btn" id="historyBtn">
               <span>🕒</span>
                <p className="sidebar_title">История</p>
            </button>
            <button className="nav_btn" id="favouritesBtn">
                <span>⭐</span>
                <p className="sidebar_title">Избранное</p>
            </button>
        </aside>
    )
}
export default Sidebar;