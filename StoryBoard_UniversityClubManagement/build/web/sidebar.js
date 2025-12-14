//topbar
document.getElementById('username-display').innerText = localStorage.getItem('username') || 'User';
document.getElementById('logout-link').addEventListener('click', function(e){
    e.preventDefault();
    // clear session/localStorage and redirect
    localStorage.removeItem('username');
    window.location.href = 'login.html';
});


// sidebar.js

function loadSidebar(role) {
    fetch('sidebar.html')
        .then(response => response.text())
        .then(data => {
            document.getElementById('sidebar-container').innerHTML = data;

            const sidebarLinks = document.getElementById('sidebar-links');
            const roleTitle = document.getElementById('role-title');

            roleTitle.innerText = role.charAt(0).toUpperCase() + role.slice(1) + ' Dashboard';

            const links = {
                
                dashboard: [
                    {label: 'Home', href:'#'},
                    {label: 'Clubs', href:'#'},
                    {label: 'Register Club', href:'#'},
                    {label: 'Activities', href:'#'},
                    {label: 'Announcements', href:'#'}
//                    {label: 'Logout', href:'#'}
                ],
                student: [
                    {label: 'Home', href:'studentDashboard.html'},
                    {label: 'Register Club', href:'registered_club.html'},
                    {label: 'Activities', href:"listActivitiesStudent.html"},
                    {label: 'Announcements', href:"listAnnouncementsStudent.html"}
//                    {label: 'Logout', href:'#'}
                ],
                lecturerMT: [
                    {label: 'Home', href:'lecturerMTDashboard.html'},
                    {label: 'Activities', href:"listActivitiesLecturerMT.html"},
                    {label: 'Announcements', href:"listAnnouncementsLecturerMT.html"}
//                    {label: 'Logout', href:'#'}
                ],
                admin: [
                    {label: 'Home', href:'adminDashboard.html'},
                    {label: 'Manage Clubs', href:"add_club.html"},
                    {label: 'Manage Activities', href:"approveActivity.html"},
//                    {label: 'Logout', href:'#'}
                ]
            };

            sidebarLinks.innerHTML = ''; // clear any existing links
            links[role].forEach(link => {
                const li = document.createElement('li');
                const a = document.createElement('a');
                a.href = link.href;
                a.innerText = link.label;
                li.appendChild(a);
                sidebarLinks.appendChild(li);
            });
        })
        .catch(err => console.error('Error loading sidebar:', err));
}
