async function loadExperiences() {
    try {
        const response = await fetch('WorkExperiences.json');
        const experiences = await response.json();

        const navigation_container = document.getElementById('navigation-container');
        const work_container = document.getElementById('experience-container');

        experiences.forEach(exp => {
            const card = document.createElement('div');
            card.className = 'experience-card';
            
            //Navigation 
            const navButton = document.createElement('button');
            navButton.className = 'nav-button';
            
             const navImage = document.createElement('img');
             navImage.src = exp.navIcon;
             navImage.alt = exp.title;
             
             navButton.appendChild(navImage);
            
            navButton.addEventListener('click', () => {
                card.scrollIntoView({
                    behavior: 'instant',
                    block: 'start',
                })
            });
            
            navigation_container.appendChild(navButton);
            
            // Generate tags HTML
            const tagsHtml = exp.tags
                .map(tag => `
                    <li class="ProjectTagBannerFlip"><img src="./images/Banner1Orange.png" alt="decorator"/></li>
                    <li class="ProjectTagEntry">${tag}</li>
                    <li class="ProjectTagBanner"><img src="./images/Banner1Orange.png" alt="decorator"/></li>
                `)
                .join(" ");
            
            let video = "";
                if (exp.youtube && exp.youtube !== "None")
                    {video = `<div class=\"YoutubeBox\"><iframe class=\"ProjectYoutubeLink\"src=\"${exp.youtube}\"></iframe></div>`}

            card.innerHTML = `           
                <section tabindex="0">
                    <div class="ProjectSection">
                        <div class="ProjectStickyTop">
                            <div class="ProjectTitle">
                                <h2 class="ProjectTitle_Text">${exp.title}</h2>
                            </div>
                            
                            <ul class="ProjectTags">
                                ${tagsHtml}
                            </ul>
                        </div>
                            <div class="PositionTime">
                                <h3 class="ProjectDate">${exp.timeStart}</h3>
                                <h3 class="ProjectPosition">${exp.position}</h3>
                                <h3 class="ProjectDate">${exp.timeEnd}</h3>
                            </div>
                       <div class="ProjectMainContent">
                            <img class="ProjectBanner" src="${exp.banner}" alt="${exp.title} banner"/>
                            <div class="ProjectSecondContent">
                                <!-- project description -->
                                <p class="ProjectDescription">
                                    ${exp.gameDescription}
                                </p>
        
                                <div>
                                    <!-- project link -->
                                    <div class="game_link_btn">
                                        <a href="${exp.link}" target="_blank" title="game page"
                                           class="btn_Full game_link">Let's play
                                            <img src="./images/Icons/ExternalLinkl.svg" class="game_link_icon"
                                                 alt="${exp.title} Hyperlink page"> </a>
                                    </div>
                                    
                                    ${video}
                                </div>
                            </div>
                       </div>

                        <div class="PositionContent">
                            <div class="PositionHorizontalBox">
                                <img src="./images/GameElements/Character_0.png" class="NPC_Character" alt="NPC character">
                                <p class="PositionDescription">
                                    ${exp.description}
                                </p>
                            </div>
                        </div>
                    </div>
                </section>
            `;

            work_container.appendChild(card);
        });

    } catch (error) {
        console.error("Error loading experiences:", error);
    }
}

loadExperiences();