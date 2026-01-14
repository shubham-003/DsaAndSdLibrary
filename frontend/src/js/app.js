const API_BASE = '/api';
        let currentTopic = null;
        let currentBranch = null;

        // Load topics on page load
        window.onload = function() {
            loadTopics();
            loadAllTags();
            
            // Allow Enter key to add tag
            setTimeout(() => {
                const tagInput = document.getElementById('tagInput');
                if (tagInput) {
                    tagInput.addEventListener('keypress', function(e) {
                        if (e.key === 'Enter') {
                            e.preventDefault();
                            addTag();
                        }
                    });
                }
            }, 100);
        };

        // Navigation functions
        function showTopics() {
            currentTopic = null;
            currentBranch = null;
            currentFileData = null;
            document.getElementById('topicsView').classList.add('active');
            document.getElementById('branchesView').classList.remove('active');
            document.getElementById('filesView').classList.remove('active');
            document.getElementById('articleView').classList.remove('active');
            document.getElementById('breadcrumb').style.display = 'none';
            loadTopics();
        }

        function showBranches(topic) {
            currentTopic = topic;
            currentBranch = null;
            currentFileData = null;
            document.getElementById('topicsView').classList.remove('active');
            document.getElementById('branchesView').classList.add('active');
            document.getElementById('filesView').classList.remove('active');
            document.getElementById('articleView').classList.remove('active');
            updateBreadcrumb(topic);
            loadBranches(topic);
        }

        function showFiles(topic, branch) {
            currentTopic = topic;
            currentBranch = branch;
            currentFileData = null;
            document.getElementById('topicsView').classList.remove('active');
            document.getElementById('branchesView').classList.remove('active');
            document.getElementById('filesView').classList.add('active');
            document.getElementById('articleView').classList.remove('active');
            updateBreadcrumb(topic, branch);
            loadFiles(topic, branch);
        }

        function updateBreadcrumb(topic, branch = null, fileName = null) {
            const breadcrumb = document.getElementById('breadcrumb');
            breadcrumb.style.display = 'flex';
            let html = '<span class="breadcrumb-item" onclick="showTopics()">Topics</span>';
            if (topic) {
                html += '<span class="breadcrumb-separator">â€º</span>';
                html += `<span class="breadcrumb-item" onclick="showBranches('${topic}')">${topic}</span>`;
            }
            if (branch) {
                html += '<span class="breadcrumb-separator">â€º</span>';
                if (fileName) {
                    html += `<span class="breadcrumb-item" onclick="showFiles('${topic}', '${branch}')">${branch}</span>`;
                } else {
                    html += `<span class="breadcrumb-item">${branch}</span>`;
                }
            }
            if (fileName) {
                html += '<span class="breadcrumb-separator">â€º</span>';
                html += `<span class="breadcrumb-item">${fileName}</span>`;
            }
            breadcrumb.innerHTML = html;
        }

        // Load functions
        async function loadTopics() {
            try {
                const response = await fetch(`${API_BASE}/topics`);
                const topics = await response.json();
                const grid = document.getElementById('topicsGrid');
                
                let html = '<div class="card create-card" onclick="showCreateTopicModal()"><div class="create-icon">+</div><div class="create-text">Create New Topic</div></div>';
                
                topics.forEach(topic => {
                    html += `
                        <div class="card" onclick="showBranches('${topic}')">
                            <div class="card-icon">ðŸ“</div>
                            <div class="card-title">${topic}</div>
                            <div class="card-actions">
                                <button class="btn btn-danger btn-small" onclick="event.stopPropagation(); deleteTopic('${topic}')">Delete</button>
                            </div>
                        </div>
                    `;
                });
                
                grid.innerHTML = html;
            } catch (error) {
                console.error('Error loading topics:', error);
            }
        }

        async function loadBranches(topic) {
            try {
                document.getElementById('branchesTitle').textContent = `Branches in ${topic}`;
                document.getElementById('branchesSubtitle').textContent = 'Select a branch to view files';
                
                const response = await fetch(`${API_BASE}/branches/${topic}`);
                const branches = await response.json();
                const grid = document.getElementById('branchesGrid');
                
                let html = `<div class="card create-card" onclick="showCreateBranchModal('${topic}')"><div class="create-icon">+</div><div class="create-text">Create New Branch</div></div>`;
                
                if (branches.length === 0) {
                    html += '<div class="empty-state"><div class="empty-state-icon">ðŸ“‚</div><div class="empty-state-text">No branches yet. Create one to get started!</div></div>';
                } else {
                    branches.forEach(branch => {
                        html += `
                            <div class="card" onclick="showFiles('${topic}', '${branch}')">
                                <div class="card-icon">ðŸ“‚</div>
                                <div class="card-title">${branch}</div>
                                <div class="card-actions">
                                    <button class="btn btn-danger btn-small" onclick="event.stopPropagation(); deleteBranch('${topic}', '${branch}')">Delete</button>
                                </div>
                            </div>
                        `;
                    });
                }
                
                grid.innerHTML = html;
            } catch (error) {
                console.error('Error loading branches:', error);
            }
        }

        async function loadFiles(topic, branch) {
            try {
                document.getElementById('filesTitle').textContent = `Files in ${branch}`;
                document.getElementById('filesSubtitle').textContent = `Topic: ${topic}`;
                
                const response = await fetch(`${API_BASE}/files/${topic}/${branch}`);
                const fileNames = await response.json();
                const grid = document.getElementById('filesGrid');
                
                let html = `<div class="card create-card" onclick="showNewFileModal('${topic}', '${branch}')"><div class="create-icon">+</div><div class="create-text">Create New File</div></div>`;
                
                if (fileNames.length === 0) {
                    html += '<div class="empty-state"><div class="empty-state-icon">ðŸ“„</div><div class="empty-state-text">No files yet. Create one to get started!</div></div>';
                } else {
                    // Fetch full file data to get tags
                    const fileDataPromises = fileNames.map(fileName => 
                        fetch(`${API_BASE}/files/${encodeURIComponent(topic)}/${encodeURIComponent(branch)}/${encodeURIComponent(fileName)}`)
                            .then(res => res.ok ? res.json() : null)
                            .catch(() => null)
                    );
                    
                    const fileDataArray = await Promise.all(fileDataPromises);
                    
                    fileNames.forEach((fileName, index) => {
                        const fileData = fileDataArray[index];
                        const tags = fileData && fileData.tags ? fileData.tags : [];
                        const displayTags = tags.slice(0, 10); // Limit to 10 tags
                        
                        let tagsHtml = '';
                        if (displayTags.length > 0) {
                            tagsHtml = '<div class="card-tags">';
                            displayTags.forEach(tag => {
                                tagsHtml += `<span class="card-tag">${escapeHtml(tag)}</span>`;
                            });
                            if (tags.length > 10) {
                                tagsHtml += `<span class="card-tag" style="background: #6c757d;">+${tags.length - 10}</span>`;
                            }
                            tagsHtml += '</div>';
                        }
                        
                        html += `
                            <div class="card" onclick="viewFile('${topic}', '${branch}', '${fileName}')">
                                <div class="card-action-icons">
                                    <div class="card-action-icon edit" onclick="event.stopPropagation(); editFile('${topic}', '${branch}', '${fileName}')" title="Edit">âœï¸</div>
                                    <div class="card-action-icon delete" onclick="event.stopPropagation(); deleteFile('${topic}', '${branch}', '${fileName}')" title="Delete">ðŸ—‘ï¸</div>
                                </div>
                                <div class="card-icon">ðŸ“„</div>
                                <div class="card-title">${escapeHtml(fileName)}</div>
                                ${tagsHtml}
                            </div>
                        `;
                    });
                }
                
                grid.innerHTML = html;
            } catch (error) {
                console.error('Error loading files:', error);
            }
        }

        // Create functions
        function showCreateTopicModal() {
            document.getElementById('topicName').value = '';
            document.getElementById('createTopicModal').style.display = 'block';
        }

        async function createTopic(event) {
            event.preventDefault();
            const topicName = document.getElementById('topicName').value.trim();
            
            if (!topicName) {
                alert('Please enter a topic name');
                return;
            }

            try {
                const response = await fetch(`${API_BASE}/topics/${topicName}`, {
                    method: 'POST'
                });

                if (response.ok) {
                    closeModal('createTopicModal');
                    await loadTopics();
                    alert('Topic created successfully!');
                } else {
                    const errorData = await response.json();
                    alert(errorData.error || 'Failed to create topic');
                }
            } catch (error) {
                console.error('Error creating topic:', error);
                alert('Error creating topic');
            }
        }

        function showCreateBranchModal(topic) {
            currentTopic = topic;
            document.getElementById('branchName').value = '';
            document.getElementById('createBranchModal').style.display = 'block';
        }

        async function createBranch(event) {
            event.preventDefault();
            if (!currentTopic) return;
            
            const branchName = document.getElementById('branchName').value.trim();
            
            if (!branchName) {
                alert('Please enter a branch name');
                return;
            }

            try {
                const response = await fetch(`${API_BASE}/branches/${currentTopic}/${branchName}`, {
                    method: 'POST'
                });

                if (response.ok) {
                    closeModal('createBranchModal');
                    await loadBranches(currentTopic);
                    alert('Branch created successfully!');
                } else {
                    const errorData = await response.json();
                    alert(errorData.error || 'Failed to create branch');
                }
            } catch (error) {
                console.error('Error creating branch:', error);
                alert('Error creating branch');
            }
        }

        let allTags = [];
        let currentTags = [];

        async function loadAllTags() {
            try {
                const response = await fetch(`${API_BASE}/tags`);
                if (response.ok) {
                    allTags = await response.json();
                    updateTagSuggestions();
                }
            } catch (error) {
                console.error('Error loading tags:', error);
            }
        }

        function updateTagSuggestions() {
            const datalist = document.getElementById('tagSuggestions');
            datalist.innerHTML = '';
            allTags.forEach(tag => {
                const option = document.createElement('option');
                option.value = tag;
                datalist.appendChild(option);
            });
        }

        function addTag() {
            const input = document.getElementById('tagInput');
            const tag = input.value.trim();
            
            if (!tag) {
                return;
            }
            
            // Check if tag already exists
            if (currentTags.includes(tag)) {
                input.value = '';
                return;
            }
            
            currentTags.push(tag);
            renderTags();
            input.value = '';
        }

        function removeTag(tag) {
            currentTags = currentTags.filter(t => t !== tag);
            renderTags();
        }

        function renderTags() {
            const container = document.getElementById('tagsContainer');
            container.innerHTML = '';
            currentTags.forEach(tag => {
                const badge = document.createElement('span');
                badge.className = 'tag-badge';
                badge.innerHTML = `
                    ${escapeHtml(tag)}
                    <span class="tag-remove" onclick="removeTag('${tag.replace(/'/g, "\\'")}')">Ã—</span>
                `;
                container.appendChild(badge);
            });
        }

        function showNewFileModal(topic, branch) {
            document.getElementById('fileTopic').value = topic;
            document.getElementById('fileBranch').value = branch;
            document.getElementById('fileName').value = '';
            document.getElementById('fileFileName').value = '';
            document.getElementById('fileQuestionText').value = '';
            document.getElementById('fileSolutionText').value = '';
            
            // Clear all dynamic lists
            document.getElementById('questionLinksContainer').innerHTML = '';
            document.getElementById('solutionLinksContainer').innerHTML = '';
            document.getElementById('answersContainer').innerHTML = '';
            document.getElementById('attachmentsContainer').innerHTML = '';
            currentTags = [];
            renderTags();
            
            // Reset counters
            questionLinkCounter = 0;
            solutionLinkCounter = 0;
            answerCounter = 0;
            attachmentCounter = 0;
            
            // Load tags
            loadAllTags();
            
            document.getElementById('modalTitle').textContent = 'New Question File';
            document.getElementById('fileModal').style.display = 'block';
            
            // Set up tag input event listener
            setTimeout(() => {
                const tagInput = document.getElementById('tagInput');
                if (tagInput) {
                    tagInput.onkeypress = function(e) {
                        if (e.key === 'Enter') {
                            e.preventDefault();
                            addTag();
                        }
                    };
                }
            }, 100);
        }

        // Dynamic form management functions
        let questionLinkCounter = 0;
        let solutionLinkCounter = 0;
        let answerCounter = 0;
        let attachmentCounter = 0;

        function addQuestionLink(url = '', description = '') {
            const container = document.getElementById('questionLinksContainer');
            const id = questionLinkCounter++;
            const html = `
                <div class="list-item" id="questionLink_${id}">
                    <div class="list-item-header">
                        <span class="list-item-title">Question Link #${id + 1}</span>
                        <button type="button" class="btn-remove" onclick="removeQuestionLink(${id})">Remove</button>
                    </div>
                    <div class="form-group" style="margin-bottom: 10px;">
                        <label>URL:</label>
                        <input type="url" id="questionLink_url_${id}" value="${url}" placeholder="https://leetcode.com/...">
                    </div>
                    <div class="form-group">
                        <label>Description:</label>
                        <input type="text" id="questionLink_desc_${id}" value="${description}" placeholder="Optional description">
                    </div>
                </div>
            `;
            container.insertAdjacentHTML('beforeend', html);
        }

        function removeQuestionLink(id) {
            document.getElementById(`questionLink_${id}`).remove();
            renumberQuestionLinks();
        }

        function renumberQuestionLinks() {
            const container = document.getElementById('questionLinksContainer');
            const items = container.querySelectorAll('.list-item');
            items.forEach((item, index) => {
                const title = item.querySelector('.list-item-title');
                if (title) {
                    title.textContent = `Question Link #${index + 1}`;
                }
            });
        }

        function addSolutionLink(url = '', description = '') {
            const container = document.getElementById('solutionLinksContainer');
            const id = solutionLinkCounter++;
            const html = `
                <div class="list-item" id="solutionLink_${id}">
                    <div class="list-item-header">
                        <span class="list-item-title">Solution Link #${id + 1}</span>
                        <button type="button" class="btn-remove" onclick="removeSolutionLink(${id})">Remove</button>
                    </div>
                    <div class="form-group" style="margin-bottom: 10px;">
                        <label>URL:</label>
                        <input type="url" id="solutionLink_url_${id}" value="${url}" placeholder="https://github.com/...">
                    </div>
                    <div class="form-group">
                        <label>Description:</label>
                        <input type="text" id="solutionLink_desc_${id}" value="${description}" placeholder="Optional description">
                    </div>
                </div>
            `;
            container.insertAdjacentHTML('beforeend', html);
        }

        function removeSolutionLink(id) {
            document.getElementById(`solutionLink_${id}`).remove();
            renumberSolutionLinks();
        }

        function renumberSolutionLinks() {
            const container = document.getElementById('solutionLinksContainer');
            const items = container.querySelectorAll('.list-item');
            items.forEach((item, index) => {
                const title = item.querySelector('.list-item-title');
                if (title) {
                    title.textContent = `Solution Link #${index + 1}`;
                }
            });
        }

        function addAnswer(code = '', explanation = '', language = 'java') {
            const container = document.getElementById('answersContainer');
            const id = answerCounter++;
            const html = `
                <div class="list-item" id="answer_${id}">
                    <div class="list-item-header">
                        <span class="list-item-title">Answer #${id + 1}</span>
                        <button type="button" class="btn-remove" onclick="removeAnswer(${id})">Remove</button>
                    </div>
                    <div class="form-group" style="margin-bottom: 10px;">
                        <label>Language:</label>
                        <select class="language-select" id="answer_lang_${id}">
                            <option value="java" ${language === 'java' ? 'selected' : ''}>Java</option>
                            <option value="python" ${language === 'python' ? 'selected' : ''}>Python</option>
                            <option value="cpp" ${language === 'cpp' ? 'selected' : ''}>C++</option>
                            <option value="javascript" ${language === 'javascript' ? 'selected' : ''}>JavaScript</option>
                            <option value="other" ${language === 'other' ? 'selected' : ''}>Other</option>
                        </select>
                    </div>
                    <div class="form-group" style="margin-bottom: 10px;">
                        <label>Code:</label>
                        <textarea class="code-block" id="answer_code_${id}" placeholder="Paste your code here...">${code.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</textarea>
                    </div>
                    <div class="form-group">
                        <label>Explanation:</label>
                        <textarea id="answer_explanation_${id}" placeholder="Explain your approach, time complexity, space complexity, etc...">${explanation.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</textarea>
                    </div>
                </div>
            `;
            container.insertAdjacentHTML('beforeend', html);
        }

        function removeAnswer(id) {
            document.getElementById(`answer_${id}`).remove();
            renumberAnswers();
        }

        function renumberAnswers() {
            const container = document.getElementById('answersContainer');
            const items = container.querySelectorAll('.list-item');
            items.forEach((item, index) => {
                const title = item.querySelector('.list-item-title');
                if (title) {
                    title.textContent = `Answer #${index + 1}`;
                }
            });
        }

        function addAttachment(type = 'link', url = '', name = '', description = '') {
            const container = document.getElementById('attachmentsContainer');
            const id = attachmentCounter++;
            const html = `
                <div class="list-item" id="attachment_${id}">
                    <div class="list-item-header">
                        <span class="list-item-title">Attachment #${id + 1}</span>
                        <button type="button" class="btn-remove" onclick="removeAttachment(${id})">Remove</button>
                    </div>
                    <div class="form-group" style="margin-bottom: 10px;">
                        <label>Type:</label>
                        <select class="language-select" id="attachment_type_${id}" onchange="updateAttachmentFields(${id})">
                            <option value="link" ${type === 'link' ? 'selected' : ''}>Link</option>
                            <option value="image" ${type === 'image' ? 'selected' : ''}>Image</option>
                            <option value="file" ${type === 'file' ? 'selected' : ''}>File</option>
                        </select>
                    </div>
                    <div class="form-group" style="margin-bottom: 10px;">
                        <label>URL/Path:</label>
                        <input type="text" id="attachment_url_${id}" value="${url}" placeholder="URL or file path">
                    </div>
                    <div class="form-group" style="margin-bottom: 10px;">
                        <label>Name:</label>
                        <input type="text" id="attachment_name_${id}" value="${name}" placeholder="Attachment name">
                    </div>
                    <div class="form-group">
                        <label>Description:</label>
                        <input type="text" id="attachment_desc_${id}" value="${description}" placeholder="Optional description">
                    </div>
                </div>
            `;
            container.insertAdjacentHTML('beforeend', html);
        }

        function removeAttachment(id) {
            document.getElementById(`attachment_${id}`).remove();
            renumberAttachments();
        }

        function renumberAttachments() {
            const container = document.getElementById('attachmentsContainer');
            const items = container.querySelectorAll('.list-item');
            items.forEach((item, index) => {
                const title = item.querySelector('.list-item-title');
                if (title) {
                    title.textContent = `Attachment #${index + 1}`;
                }
            });
        }

        function updateAttachmentFields(id) {
            // Could add logic here to show/hide fields based on type
        }

        let currentFileData = null;
        let currentFileTopic = null;
        let currentFileBranch = null;
        let currentFileName = null;

        async function viewFile(topic, branch, fileName) {
            try {
                // URL encode the file name to handle special characters
                const encodedTopic = encodeURIComponent(topic);
                const encodedBranch = encodeURIComponent(branch);
                const encodedFileName = encodeURIComponent(fileName);
                
                const response = await fetch(`${API_BASE}/files/${encodedTopic}/${encodedBranch}/${encodedFileName}`);
                if (!response.ok) {
                    throw new Error(`Failed to load file: ${response.status}`);
                }
                const file = await response.json();

                // Store current file info
                currentFileData = file;
                currentFileTopic = topic;
                currentFileBranch = branch;
                currentFileName = fileName;

                // Show article view
                showArticleView(file, topic, branch);
            } catch (error) {
                console.error('Error loading file:', error);
                alert('Error loading file: ' + error.message);
            }
        }

        function showArticleView(file, topic, branch) {
            // Hide all views
            document.getElementById('topicsView').classList.remove('active');
            document.getElementById('branchesView').classList.remove('active');
            document.getElementById('filesView').classList.remove('active');
            document.getElementById('articleView').classList.add('active');

            // Update breadcrumb
            updateBreadcrumb(topic, branch, file.name);

            // Set title and meta
            document.getElementById('articleTitle').textContent = file.name || 'Untitled';
            
            const metaInfo = [];
            if (file.createdAt) {
                const createdDate = new Date(file.createdAt);
                metaInfo.push(`Created: ${createdDate.toLocaleDateString()}`);
            }
            if (file.updatedAt) {
                const updatedDate = new Date(file.updatedAt);
                metaInfo.push(`Updated: ${updatedDate.toLocaleDateString()}`);
            }
            document.getElementById('articleMeta').textContent = metaInfo.join(' â€¢ ');

            // Build article content
            let html = '<div class="article-metadata">';
            html += `<div class="article-metadata-item"><strong>Topic:</strong> ${topic}</div>`;
            html += `<div class="article-metadata-item"><strong>Branch:</strong> ${branch}</div>`;
            html += '</div>';

            // Tags section - placed right after metadata, before content
            const tags = file.tags || [];
            if (tags.length > 0) {
                html += '<div style="margin-bottom: 30px; padding: 15px 0; border-bottom: 2px solid #e9ecef;">';
                html += '<div style="display: flex; flex-wrap: wrap; gap: 8px; align-items: center;">';
                html += '<span style="font-weight: 600; color: #667eea; margin-right: 10px;">Tags:</span>';
                tags.forEach(tag => {
                    html += `<span class="tag-badge" style="cursor: default;">${escapeHtml(tag)}</span>`;
                });
                html += '</div>';
                html += '</div>';
            }

            // Question Links section
            const questionLinks = file.questionLinks || [];
            if (questionLinks.length > 0 || file.questionLink) {
                html += '<div class="article-section">';
                html += '<div class="article-section-title">ðŸ”— Question Links</div>';
                if (questionLinks.length > 0) {
                    questionLinks.forEach((link, index) => {
                        html += `<div style="margin-bottom: 10px;">`;
                        html += `<a href="${escapeHtml(link.url)}" target="_blank" class="article-link">${escapeHtml(link.url)}</a>`;
                        if (link.description) {
                            html += `<div style="margin-top: 5px; color: #6c757d; font-size: 0.9em;">${escapeHtml(link.description)}</div>`;
                        }
                        html += `</div>`;
                    });
                } else if (file.questionLink) {
                    // Legacy support
                    html += `<a href="${escapeHtml(file.questionLink)}" target="_blank" class="article-link">${escapeHtml(file.questionLink)}</a>`;
                }
                html += '</div>';
            }

            // Question Text section
            if (file.questionText && file.questionText.trim()) {
                html += '<div class="article-section">';
                html += '<div class="article-section-title">â“ Question</div>';
                html += `<div class="article-text">${escapeHtml(file.questionText)}</div>`;
                html += '</div>';
            }

            // Solution Links section
            const solutionLinks = file.solutionLinks || [];
            if (solutionLinks.length > 0 || file.solutionLink) {
                html += '<div class="article-section">';
                html += '<div class="article-section-title">ðŸ’¡ Solution Links</div>';
                if (solutionLinks.length > 0) {
                    solutionLinks.forEach((link, index) => {
                        html += `<div style="margin-bottom: 10px;">`;
                        html += `<a href="${escapeHtml(link.url)}" target="_blank" class="article-link">${escapeHtml(link.url)}</a>`;
                        if (link.description) {
                            html += `<div style="margin-top: 5px; color: #6c757d; font-size: 0.9em;">${escapeHtml(link.description)}</div>`;
                        }
                        html += `</div>`;
                    });
                } else if (file.solutionLink) {
                    // Legacy support
                    html += `<a href="${escapeHtml(file.solutionLink)}" target="_blank" class="article-link">${escapeHtml(file.solutionLink)}</a>`;
                }
                html += '</div>';
            }

            // Solution Text section
            if (file.solutionText && file.solutionText.trim()) {
                html += '<div class="article-section">';
                html += '<div class="article-section-title">âœï¸ Your Solution</div>';
                html += `<div class="article-text">${escapeHtml(file.solutionText)}</div>`;
                html += '</div>';
            }

            // Answers section
            const answers = file.answers || [];
            if (answers.length > 0) {
                html += '<div class="article-section">';
                html += '<div class="article-section-title">ðŸ’» Answers</div>';
                answers.forEach((answer, index) => {
                    const answerId = `answer_${index}`;
                    html += `<div style="margin-bottom: 30px; padding: 20px; background: #f8f9fa; border-radius: 8px; border-left: 4px solid #667eea;">`;
                    html += `<div style="font-weight: 600; color: #667eea; margin-bottom: 15px;">Answer #${index + 1} (${answer.language || 'java'})</div>`;
                    
                    // Layout toggle
                    html += `<div class="answer-layout-toggle">`;
                    html += `<button class="layout-toggle-btn active" onclick="toggleAnswerLayout('${answerId}', 'vertical')" id="${answerId}_btn_vertical">ðŸ“„ Vertical</button>`;
                    html += `<button class="layout-toggle-btn" onclick="toggleAnswerLayout('${answerId}', 'sidebyside')" id="${answerId}_btn_sidebyside">â†”ï¸ Side by Side</button>`;
                    html += `</div>`;
                    
                    // Answer content container
                    html += `<div class="answer-content-vertical" id="${answerId}_content">`;
                    
                    // Code block
                    if (answer.code && answer.code.trim()) {
                        html += `<div style="margin-bottom: 15px;">`;
                        html += `<div style="font-weight: 600; margin-bottom: 8px; color: #333;">Code:</div>`;
                        html += `<div class="answer-code-block"><code>${escapeHtmlPreserveWhitespace(answer.code)}</code></div>`;
                        html += `</div>`;
                    } else {
                        html += `<div style="margin-bottom: 15px;"></div>`;
                    }
                    
                    // Explanation block
                    if (answer.explanation && answer.explanation.trim()) {
                        html += `<div>`;
                        html += `<div style="font-weight: 600; margin-bottom: 8px; color: #333;">Explanation:</div>`;
                        html += `<div class="answer-explanation-block">${escapeHtml(answer.explanation)}</div>`;
                        html += `</div>`;
                    } else {
                        html += `<div></div>`;
                    }
                    
                    html += `</div>`; // Close answer-content container
                    html += `</div>`; // Close answer div
                });
                html += '</div>';
            }

            // Attachments section
            const attachments = file.attachments || [];
            if (attachments.length > 0) {
                html += '<div class="article-section">';
                html += '<div class="article-section-title">ðŸ“Ž Attachments</div>';
                attachments.forEach((attachment, index) => {
                    html += `<div style="margin-bottom: 15px; padding: 15px; background: #f8f9fa; border-radius: 6px;">`;
                    if (attachment.type === 'image') {
                        html += `<div style="margin-bottom: 10px;"><img src="${escapeHtml(attachment.url)}" alt="${escapeHtml(attachment.name || 'Image')}" style="max-width: 100%; border-radius: 6px;"></div>`;
                    }
                    if (attachment.name) {
                        html += `<div style="font-weight: 600; margin-bottom: 5px;">${escapeHtml(attachment.name)}</div>`;
                    }
                    if (attachment.url && attachment.type !== 'image') {
                        html += `<a href="${escapeHtml(attachment.url)}" target="_blank" class="article-link">${escapeHtml(attachment.url)}</a>`;
                    }
                    if (attachment.description) {
                        html += `<div style="margin-top: 5px; color: #6c757d; font-size: 0.9em;">${escapeHtml(attachment.description)}</div>`;
                    }
                    html += `</div>`;
                });
                html += '</div>';
            }


            // Legacy sections for backward compatibility
            if (file.notes && file.notes.trim()) {
                html += '<div class="article-section">';
                html += '<div class="article-section-title">ðŸ“ Notes (Legacy)</div>';
                html += `<div class="article-text">${escapeHtml(file.notes)}</div>`;
                html += '</div>';
            }

            if (file.content && file.content.trim()) {
                html += '<div class="article-section">';
                html += '<div class="article-section-title">ðŸ“„ Additional Content (Legacy)</div>';
                html += `<div class="article-text">${escapeHtml(file.content)}</div>`;
                html += '</div>';
            }

            document.getElementById('articleContent').innerHTML = html;
        }

        function escapeHtml(text) {
            if (text == null) return '';
            const div = document.createElement('div');
            div.textContent = text;
            return div.innerHTML;
        }

        function escapeHtmlPreserveWhitespace(text) {
            if (text == null) return '';
            // Escape HTML but preserve whitespace and newlines
            return text
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;')
                .replace(/'/g, '&#039;');
        }

        function toggleAnswerLayout(answerId, layout) {
            const content = document.getElementById(`${answerId}_content`);
            const btnVertical = document.getElementById(`${answerId}_btn_vertical`);
            const btnSideBySide = document.getElementById(`${answerId}_btn_sidebyside`);
            
            if (layout === 'vertical') {
                content.className = 'answer-content-vertical';
                btnVertical.classList.add('active');
                btnSideBySide.classList.remove('active');
            } else {
                content.className = 'answer-content-sidebyside';
                btnSideBySide.classList.add('active');
                btnVertical.classList.remove('active');
            }
        }

        function goBackToFiles() {
            if (currentFileTopic && currentFileBranch) {
                showFiles(currentFileTopic, currentFileBranch);
            }
        }

        function editCurrentFile() {
            if (!currentFileData || !currentFileTopic || !currentFileBranch || !currentFileName) {
                return;
            }
            editFile(currentFileTopic, currentFileBranch, currentFileName);
        }

        async function editFile(topic, branch, fileName) {
            try {
                // URL encode the file name to handle special characters
                const encodedTopic = encodeURIComponent(topic);
                const encodedBranch = encodeURIComponent(branch);
                const encodedFileName = encodeURIComponent(fileName);
                
                const response = await fetch(`${API_BASE}/files/${encodedTopic}/${encodedBranch}/${encodedFileName}`);
                if (!response.ok) {
                    throw new Error(`Failed to load file: ${response.status}`);
                }
                const file = await response.json();

                document.getElementById('fileTopic').value = topic;
                document.getElementById('fileBranch').value = branch;
                document.getElementById('fileName').value = fileName;
                document.getElementById('fileFileName').value = file.name || fileName;
                document.getElementById('fileQuestionText').value = file.questionText || '';
                document.getElementById('fileSolutionText').value = file.solutionText || '';
                
                // Reset counters
                questionLinkCounter = 0;
                solutionLinkCounter = 0;
                answerCounter = 0;
                attachmentCounter = 0;
                
                // Clear containers
                document.getElementById('questionLinksContainer').innerHTML = '';
                document.getElementById('solutionLinksContainer').innerHTML = '';
                document.getElementById('answersContainer').innerHTML = '';
                document.getElementById('attachmentsContainer').innerHTML = '';
                
                // Populate tags
                currentTags = file.tags ? [...file.tags] : [];
                renderTags();
                loadAllTags();
                
                // Populate question links
                if (file.questionLinks && file.questionLinks.length > 0) {
                    file.questionLinks.forEach(link => {
                        addQuestionLink(link.url || '', link.description || '');
                    });
                } else if (file.questionLink) {
                    // Legacy support
                    addQuestionLink(file.questionLink, '');
                }
                
                // Populate solution links
                if (file.solutionLinks && file.solutionLinks.length > 0) {
                    file.solutionLinks.forEach(link => {
                        addSolutionLink(link.url || '', link.description || '');
                    });
                } else if (file.solutionLink) {
                    // Legacy support
                    addSolutionLink(file.solutionLink, '');
                }
                
                // Populate answers
                if (file.answers && file.answers.length > 0) {
                    file.answers.forEach(answer => {
                        addAnswer(answer.code || '', answer.explanation || '', answer.language || 'java');
                    });
                }
                
                // Populate attachments
                if (file.attachments && file.attachments.length > 0) {
                    file.attachments.forEach(attachment => {
                        addAttachment(attachment.type || 'link', attachment.url || '', attachment.name || '', attachment.description || '');
                    });
                }
                
                document.getElementById('modalTitle').textContent = 'Edit Question File';
                document.getElementById('fileModal').style.display = 'block';
                
                // Set up tag input event listener
                setTimeout(() => {
                    const tagInput = document.getElementById('tagInput');
                    if (tagInput) {
                        tagInput.onkeypress = function(e) {
                            if (e.key === 'Enter') {
                                e.preventDefault();
                                addTag();
                            }
                        };
                    }
                }, 100);
            } catch (error) {
                console.error('Error opening file for edit:', error);
                alert('Error loading file: ' + error.message);
            }
        }

        async function saveFile(event) {
            event.preventDefault();

            const topic = document.getElementById('fileTopic').value;
            const branch = document.getElementById('fileBranch').value;
            const oldFileName = document.getElementById('fileName').value;
            const newFileName = document.getElementById('fileFileName').value.trim();

            if (!newFileName) {
                alert('Please enter a file name');
                return;
            }

            // Collect question links
            const questionLinks = [];
            for (let i = 0; i < questionLinkCounter; i++) {
                const item = document.getElementById(`questionLink_${i}`);
                if (item) {
                    const url = document.getElementById(`questionLink_url_${i}`).value.trim();
                    if (url) {
                        questionLinks.push({
                            url: url,
                            description: document.getElementById(`questionLink_desc_${i}`).value.trim()
                        });
                    }
                }
            }

            // Collect solution links
            const solutionLinks = [];
            for (let i = 0; i < solutionLinkCounter; i++) {
                const item = document.getElementById(`solutionLink_${i}`);
                if (item) {
                    const url = document.getElementById(`solutionLink_url_${i}`).value.trim();
                    if (url) {
                        solutionLinks.push({
                            url: url,
                            description: document.getElementById(`solutionLink_desc_${i}`).value.trim()
                        });
                    }
                }
            }

            // Collect answers
            const answers = [];
            for (let i = 0; i < answerCounter; i++) {
                const item = document.getElementById(`answer_${i}`);
                if (item) {
                    const code = document.getElementById(`answer_code_${i}`).value.trim();
                    const explanation = document.getElementById(`answer_explanation_${i}`).value.trim();
                    if (code || explanation) {
                        answers.push({
                            code: code,
                            explanation: explanation,
                            language: document.getElementById(`answer_lang_${i}`).value
                        });
                    }
                }
            }

            // Collect attachments
            const attachments = [];
            for (let i = 0; i < attachmentCounter; i++) {
                const item = document.getElementById(`attachment_${i}`);
                if (item) {
                    const url = document.getElementById(`attachment_url_${i}`).value.trim();
                    if (url) {
                        attachments.push({
                            type: document.getElementById(`attachment_type_${i}`).value,
                            url: url,
                            name: document.getElementById(`attachment_name_${i}`).value.trim(),
                            description: document.getElementById(`attachment_desc_${i}`).value.trim()
                        });
                    }
                }
            }

            const fileData = {
                name: newFileName,
                branch: branch,
                topic: topic,
                questionLinks: questionLinks,
                questionText: document.getElementById('fileQuestionText').value.trim(),
                solutionLinks: solutionLinks,
                solutionText: document.getElementById('fileSolutionText').value.trim(),
                answers: answers,
                attachments: attachments,
                tags: currentTags
            };

            try {
                const url = `${API_BASE}/files`;
                const method = oldFileName ? 'PUT' : 'POST';

                const response = await fetch(url, {
                    method: method,
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(fileData)
                });

                if (response.ok) {
                    closeModal('fileModal');
                    // If we're viewing the article, refresh it; otherwise reload files list
                    if (document.getElementById('articleView').classList.contains('active')) {
                        await viewFile(topic, branch, newFileName);
                    } else {
                        await loadFiles(topic, branch);
                    }
                    alert('File saved successfully!');
                } else {
                    let errorMessage = 'Failed to save file';
                    try {
                        const errorData = await response.json();
                        if (errorData.error) {
                            errorMessage = errorData.error;
                        }
                    } catch (e) {
                        errorMessage = `Failed to save file: ${response.status} ${response.statusText}`;
                    }
                    console.error('Save error:', errorMessage);
                    alert(errorMessage);
                }
            } catch (error) {
                console.error('Error saving file:', error);
                alert('Error saving file: ' + error.message);
            }
        }

        // Delete functions
        async function deleteTopic(topic) {
            if (!confirm(`Are you sure you want to delete topic "${topic}"? This will delete all branches and files inside it!`)) {
                return;
            }

            try {
                const response = await fetch(`${API_BASE}/topics/${topic}`, {
                    method: 'DELETE'
                });

                if (response.ok) {
                    if (currentTopic === topic) {
                        showTopics();
                    } else {
                        await loadTopics();
                    }
                    alert('Topic deleted successfully!');
                } else {
                    const errorData = await response.json();
                    alert(errorData.error || 'Failed to delete topic');
                }
            } catch (error) {
                console.error('Error deleting topic:', error);
                alert('Error deleting topic');
            }
        }

        async function deleteBranch(topic, branch) {
            if (!confirm(`Are you sure you want to delete branch "${branch}"? This will delete all files inside it!`)) {
                return;
            }

            try {
                const response = await fetch(`${API_BASE}/branches/${topic}/${branch}`, {
                    method: 'DELETE'
                });

                if (response.ok) {
                    if (currentBranch === branch) {
                        showBranches(topic);
                    } else {
                        await loadBranches(topic);
                    }
                    alert('Branch deleted successfully!');
                } else {
                    const errorData = await response.json();
                    alert(errorData.error || 'Failed to delete branch');
                }
            } catch (error) {
                console.error('Error deleting branch:', error);
                alert('Error deleting branch');
            }
        }

        async function deleteFile(topic, branch, fileName) {
            if (!confirm(`Are you sure you want to delete "${fileName}"?`)) {
                return;
            }

            try {
                // URL encode the file name to handle special characters
                const encodedTopic = encodeURIComponent(topic);
                const encodedBranch = encodeURIComponent(branch);
                const encodedFileName = encodeURIComponent(fileName);
                
                const response = await fetch(`${API_BASE}/files/${encodedTopic}/${encodedBranch}/${encodedFileName}`, {
                    method: 'DELETE'
                });

                if (response.ok) {
                    await loadFiles(topic, branch);
                    alert('File deleted successfully!');
                } else {
                    const errorData = await response.json();
                    alert(errorData.error || 'Failed to delete file');
                }
            } catch (error) {
                console.error('Error deleting file:', error);
                alert('Error deleting file');
            }
        }

        function closeModal(modalId) {
            document.getElementById(modalId).style.display = 'none';
        }

        window.onclick = function(event) {
            const modals = ['createTopicModal', 'createBranchModal', 'fileModal'];
            modals.forEach(modalId => {
                const modal = document.getElementById(modalId);
                if (event.target === modal) {
                    closeModal(modalId);
                }
            });
        }
