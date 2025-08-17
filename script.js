const fetchButton = document.getElementById("fetchBtn");

const input = document.getElementById("username");

const profileContainer = document.getElementById("profile");


fetchButton.addEventListener("click", () => {

    if(!input.value) return alert("You need to enter a GitHub username");

    else{
    
        fetch(`https://api.github.com/users/${input.value}`)
    .then(response => response.json())   
    .then(data => {
        if(input.value !== data.login){
            return profileContainer.innerHTML = `<p>THERE IS NO SUCH USER</p>`
        }

        else {
        profileContainer.innerHTML = `
        <img src="${data.avatar_url}">
        <p>${data.login}</p>
        <p>Followers: ${data.followers}</p>
        <a href="${data.html_url}">Main Page</a>
        <p class="re"><a href="${data.html_url}?tab=repositories">Repos</a></p>
        <p class="re"><a href="${data.events_url}">Events</a></p>
        `;
        }
        
    }
    )

    .catch(err => {
        profileContainer.innerHTML = "<p>ERROR</p>"
        console.error(err);
    });
}
})


/* 
api adresinde bir kullanıcının bilgileri böyle görünüyor: 
{
    "login": "defunkt",
    "id": 2,
    "node_id": "MDQ6VXNlcjI=",
    "avatar_url": "https://avatars.githubusercontent.com/u/2?v=4",
    "gravatar_id": "",
    "url": "https://api.github.com/users/defunkt",
    "html_url": "https://github.com/defunkt",
    "followers_url": "https://api.github.com/users/defunkt/followers",
    "following_url": "https://api.github.com/users/defunkt/following{/other_user}",
    "gists_url": "https://api.github.com/users/defunkt/gists{/gist_id}",
    "starred_url": "https://api.github.com/users/defunkt/starred{/owner}{/repo}",
    "subscriptions_url": "https://api.github.com/users/defunkt/subscriptions",
    "organizations_url": "https://api.github.com/users/defunkt/orgs",
    "repos_url": "https://api.github.com/users/defunkt/repos",
    "events_url": "https://api.github.com/users/defunkt/events{/privacy}",
    "received_events_url": "https://api.github.com/users/defunkt/received_events",
    "type": "User",
    "user_view_type": "public",
    "site_admin": false
  } 
    */