const posts = [
    {
        name: "Vincent van Gogh",
        username: "vincey1853",
        location: "Zundert, Netherlands",
        avatar: "images/avatar-vangogh.jpg",
        post: "images/post-vangogh.jpg",
        comment: "just took a few mushrooms lol",
        likes: 21492
    },
    {
        name: "Gustave Courbet",
        username: "gus1819",
        location: "Ornans, France",
        avatar: "images/avatar-courbet.jpg",
        post: "images/post-courbet.jpg",
        comment: "i'm feelin a bit stressed tbh",
        likes: 12502
    },
    {
        name: "Joseph Ducreux",
        username: "jd1735",
        location: "Paris, France",
        avatar: "images/avatar-ducreux.jpg",
        post: "images/post-ducreux.jpg",
        comment: "gm friends! which coin are YOU stacking up today?? post below and WAGMI!",
        likes: 15159
    }
];

// 1. DEFINE THE CURRENT USER'S USERNAME
const currentUsername = "OldagramFan22"; 
const mainContainer = document.getElementById("main-container");

function renderPosts() {
    let feedHtml = '';
    for (let i = 0; i < posts.length; i++) {
        const post = posts[i];
        feedHtml += `
            <div class="post-container">
                <div class="post-user-info">
                    <img class="post-pfp-img" src="${post.avatar}"/>
                    <div class="post-user-info-text-container">
                        <h1 class="post-username">${post.name}</h1>
                        <h2 class="post-location">${post.location}</h2>
                    </div>
                </div>
                
                <img class="post-img" src="${post.post}" alt="${post.name}'s post" data-post-index="${i}"/>
                
                <div class="post-icons">
                    <svg class="icon heart-icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" data-post-index="${i}">
                        <path fill-rule="evenodd" clip-rule="evenodd" d="M12 6.00019C10.2006 3.90317 7.19377 3.2551 4.93923 5.17534C2.68468 7.09558 2.36727 10.3061 4.13778 12.5772C5.60984 14.4654 10.0648 18.4479 11.5249 19.7369C11.6882 19.8811 11.7699 19.9532 11.8652 19.9815C11.9483 20.0062 12.0393 20.0062 12.1225 19.9815C12.2178 19.9532 12.2994 19.8811 12.4628 19.7369C13.9229 18.4479 18.3778 14.4654 19.8499 12.5772C21.6204 10.3061 21.3417 7.07538 19.0484 5.17534C16.7551 3.2753 13.7994 3.90317 12 6.00019Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                    <img class="icon comment-icon" src="images/icon-comment.png" alt="Comment icon">
                    <img id="dm-icon" class="icon" src="images/icon-dm.png" alt="share icon">
                </div>
                
                <h1 class="post-likes">
                    <span class="post-count-el">${post.likes.toLocaleString("en-US")}</span> likes
                </h1>
                
                <div class="post-caption">
                    <p><span class="post-username">${post.username}</span> ${post.comment}</p>
                </div>
                
                <div class="comments-section"></div>
            </div>
        `;
    }
    mainContainer.innerHTML = feedHtml;
}

function handleLike(postIndex, heartIcon, likeCountSpan) {
    const isLiked = heartIcon.classList.toggle("liked");
    if (isLiked) {
        posts[postIndex].likes++;
    } else {
        posts[postIndex].likes--;
    }
    likeCountSpan.textContent = posts[postIndex].likes.toLocaleString("en-US");
}

// 2. UPDATE THE MAIN CLICK LISTENER TO HANDLE COMMENT ICON CLICKS
mainContainer.addEventListener('click', function(e) {
    // Logic for liking a post
    if (e.target.classList.contains('heart-icon') || e.target.closest('.heart-icon')) {
        const heartIcon = e.target.closest('.heart-icon');
        const postIndex = heartIcon.dataset.postIndex;
        const postContainer = heartIcon.closest('.post-container');
        const likeCountSpan = postContainer.querySelector('.post-count-el');
        handleLike(postIndex, heartIcon, likeCountSpan);
    } 
    // Logic for clicking the comment icon
    else if (e.target.classList.contains('comment-icon')) {
        const postContainer = e.target.closest('.post-container');
        const commentsSection = postContainer.querySelector('.comments-section');
        
        // Check if an input box already exists to prevent duplicates
        if (!commentsSection.querySelector('.comment-input')) {
            const inputBox = document.createElement('input');
            inputBox.type = 'text';
            inputBox.placeholder = 'Add a comment...';
            inputBox.className = 'comment-input';
            
            // Add listener for the "Enter" key
            inputBox.addEventListener('keydown', function(event) {
                if (event.key === 'Enter' && inputBox.value.trim() !== '') {
                    event.preventDefault(); // Prevents default form submission
                    
                    // Create new comment HTML
                    const newComment = document.createElement('p');
                    newComment.innerHTML = `<span class="post-username">${currentUsername}</span> ${inputBox.value}`;
                    
                    // Add the new comment and remove the input box
                    commentsSection.appendChild(newComment);
                    inputBox.remove();
                }
            });
            
            commentsSection.appendChild(inputBox);
            inputBox.focus(); // Automatically focus the input box
        }
    }
});

mainContainer.addEventListener('dblclick', function(e){
    if(e.target.classList.contains('post-img')){
        const postImg = e.target;
        const postIndex = postImg.dataset.postIndex;
        const postContainer = postImg.closest('.post-container');
        const heartIcon = postContainer.querySelector('.heart-icon');
        const likeCountSpan = postContainer.querySelector('.post-count-el');
        handleLike(postIndex, heartIcon, likeCountSpan);
    }
});

renderPosts();