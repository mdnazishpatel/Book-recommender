// 📚 Book data by mood
const books = {
  spiritual: [
    {
      title: "The Sealed Nectar (Ar-Raheeq Al-Makhtum)",
      author: "Safiur Rahman Mubarakpuri",
      description: "The most authentic and comprehensive biography of Prophet Muhammad (PBUH), winner of the first prize by the World Muslim League.",
      cover: "https://covers.openlibrary.org/b/isbn/9789960899855-L.jpg",
      link: "https://www.goodreads.com/book/show/1215644.The_Sealed_Nectar",
      tags: ["Biography", "Islamic", "Inspiration"]
    },
    {
      title: "In the Footsteps of the Prophet",
      author: "Tariq Ramadan",
      description: "A beautiful exploration of Prophet Muhammad's life and teachings, showing how his example can guide us today.",
      cover: "https://covers.openlibrary.org/b/isbn/9780195374766-L.jpg",
      link: "https://www.goodreads.com/book/show/1850002.In_the_Footsteps_of_the_Prophet",
      tags: ["Islamic", "Spirituality", "Guidance"]
    },
    {
      title: "The Road to Mecca",
      author: "Muhammad Asad",
      description: "A fascinating autobiography of a Jewish Austrian who converted to Islam and traveled through the Middle East.",
      cover: "https://covers.openlibrary.org/b/isbn/9781887752374-L.jpg",
      link: "https://www.goodreads.com/book/show/94327.The_Road_to_Mecca",
      tags: ["Autobiography", "Journey", "Faith"]
    },
    {
      title: "Reclaim Your Heart",
      author: "Yasmin Mogahed",
      description: "A powerful collection of reflections on spiritual purification and finding inner peace.",
      cover: "https://covers.openlibrary.org/b/isbn/9781467599005-L.jpg",
      link: "https://www.goodreads.com/book/show/18144590-reclaim-your-heart",
      tags: ["Self-help", "Spirituality", "Islamic"]
    }
  ],

  romantic: [
    {
      title: "The Forty Rules of Love",
      author: "Elif Shafak",
      description: "A beautiful blend of modern love story and the mystical relationship between Rumi and Shams of Tabriz.",
      cover: "https://covers.openlibrary.org/b/isbn/9780670021482-L.jpg",
      link: "https://www.goodreads.com/book/show/6642715-the-forty-rules-of-love",
      tags: ["Romance", "Historical", "Sufi"]
    },
    {
      title: "Pride and Prejudice",
      author: "Jane Austen",
      description: "The timeless tale of Elizabeth Bennet and Mr. Darcy's love story, full of wit and romance.",
      cover: "https://covers.openlibrary.org/b/isbn/9780141439518-L.jpg",
      link: "https://www.goodreads.com/book/show/1885.Pride_and_Prejudice",
      tags: ["Classic", "Romance", "Literature"]
    },
    {
      title: "Does My Head Look Big in This?",
      author: "Randa Abdel-Fattah",
      description: "A charming story about a Muslim teen navigating love, identity, and wearing hijab in Australia.",
      cover: "https://covers.openlibrary.org/b/isbn/9780439922333-L.jpg",
      link: "https://www.goodreads.com/book/show/599927.Does_My_Head_Look_Big_in_This_",
      tags: ["Young Adult", "Romance", "Muslim"]
    },
    {
      title: "Written in the Stars",
      author: "Aisha Saeed",
      description: "A powerful story about love, family expectations, and finding your own path in Pakistani-American culture.",
      cover: "https://covers.openlibrary.org/b/isbn/9780399171727-L.jpg",
      link: "https://www.goodreads.com/book/show/25622443-written-in-the-stars",
      tags: ["Romance", "Culture", "Family"]
    }
  ],

  motivated: [
    {
      title: "Atomic Habits",
      author: "James Clear",
      description: "Learn how tiny changes can create remarkable results and transform your life through better habits.",
      cover: "https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg",
      link: "https://www.goodreads.com/book/show/40121378-atomic-habits",
      tags: ["Self-help", "Productivity", "Success"]
    },
    {
      title: "The 7 Habits of Highly Effective People",
      author: "Stephen R. Covey",
      description: "Timeless principles for personal and professional effectiveness that have inspired millions.",
      cover: "https://covers.openlibrary.org/b/isbn/9781451639612-L.jpg",
      link: "https://www.goodreads.com/book/show/36072.The_7_Habits_of_Highly_Effective_People",
      tags: ["Leadership", "Success", "Personal Growth"]
    },
    {
      title: "The Alchemist",
      author: "Paulo Coelho",
      description: "A magical fable about following your dreams and listening to your heart's wisdom.",
      cover: "https://covers.openlibrary.org/b/isbn/9780062315007-L.jpg",
      link: "https://www.goodreads.com/book/show/865.The_Alchemist",
      tags: ["Inspiration", "Dreams", "Adventure"]
    }
  ],

  adventurous: [
    {
      title: "Sapiens: A Brief History of Humankind",
      author: "Yuval Noah Harari",
      description: "An incredible journey through human history, from hunter-gatherers to the digital age.",
      cover: "https://covers.openlibrary.org/b/isbn/9780062316097-L.jpg",
      link: "https://www.goodreads.com/book/show/23692271-sapiens",
      tags: ["History", "Science", "Philosophy"]
    },
    {
      title: "Wild: From Lost to Found",
      author: "Cheryl Strayed",
      description: "An inspiring memoir about hiking 1,100 miles of the Pacific Crest Trail to find healing.",
      cover: "https://covers.openlibrary.org/b/isbn/9780307592736-L.jpg",
      link: "https://www.goodreads.com/book/show/12262741-wild",
      tags: ["Memoir", "Adventure", "Self-discovery"]
    },
    {
      title: "The Adventures of Ibn Battuta",
      author: "Ross E. Dunn",
      description: "Follow the incredible 14th-century Muslim explorer who traveled further than Marco Polo.",
      cover: "https://covers.openlibrary.org/b/isbn/9780520272927-L.jpg",
      link: "https://www.goodreads.com/book/show/144575.The_Adventures_of_Ibn_Battuta",
      tags: ["History", "Travel", "Islamic"]
    }
  ],

  peaceful: [
    {
      title: "The Book of Tea",
      author: "Kakuzo Okakura",
      description: "A serene meditation on the Japanese tea ceremony and the philosophy of simplicity.",
      cover: "https://covers.openlibrary.org/b/isbn/9780486200705-L.jpg",
      link: "https://www.goodreads.com/book/show/34729.The_Book_of_Tea",
      tags: ["Philosophy", "Meditation", "Culture"]
    },
    {
      title: "The Little Prince",
      author: "Antoine de Saint-Exupéry",
      description: "A timeless tale that speaks to the child within us all about love, friendship, and wonder.",
      cover: "https://covers.openlibrary.org/b/isbn/9780156012195-L.jpg",
      link: "https://www.goodreads.com/book/show/157993.The_Little_Prince",
      tags: ["Classic", "Philosophy", "Wonder"]
    },
    {
      title: "The Prophet",
      author: "Kahlil Gibran",
      description: "Poetic wisdom on life, love, work, and spirituality that has touched millions of hearts.",
      cover: "https://covers.openlibrary.org/b/isbn/9780679783381-L.jpg",
      link: "https://www.goodreads.com/book/show/2547.The_Prophet",
      tags: ["Poetry", "Wisdom", "Spirituality"]
    }
  ],

  emotional: [
    {
      title: "Man's Search for Meaning",
      author: "Viktor E. Frankl",
      description: "A psychiatrist's profound insights from surviving Nazi concentration camps and finding purpose in suffering.",
      cover: "https://covers.openlibrary.org/b/isbn/9780807014295-L.jpg",
      link: "https://www.goodreads.com/book/show/4069.Man_s_Search_for_Meaning",
      tags: ["Psychology", "Philosophy", "Hope"]
    },
    {
      title: "The Kite Runner",
      author: "Khaled Hosseini",
      description: "A heart-wrenching tale of friendship, betrayal, and redemption set against Afghanistan's history.",
      cover: "https://covers.openlibrary.org/b/isbn/9781594631931-L.jpg",
      link: "https://www.goodreads.com/book/show/77203.The_Kite_Runner",
      tags: ["Drama", "Afghanistan", "Friendship"]
    },
    {
      title: "The Fault in Our Stars",
      author: "John Green",
      description: "A beautiful and heartbreaking story about love, loss, and finding meaning in limited time.",
      cover: "https://covers.openlibrary.org/b/isbn/9780525478812-L.jpg",
      link: "https://www.goodreads.com/book/show/11870085-the-fault-in-our-stars",
      tags: ["Young Adult", "Romance", "Life"]
    }
  ],

  inspiring: [
    {
      title: "I Am Malala",
      author: "Malala Yousafzai",
      description: "The inspiring story of the youngest Nobel Prize winner who fought for girls' education.",
      cover: "https://covers.openlibrary.org/b/isbn/9780316322409-L.jpg",
      link: "https://www.goodreads.com/book/show/17851885-i-am-malala",
      tags: ["Biography", "Inspiration", "Education"]
    },
    {
      title: "Educated",
      author: "Tara Westover",
      description: "A powerful memoir about the transformative power of education and breaking free from limitations.",
      cover: "https://covers.openlibrary.org/b/isbn/9780399590504-L.jpg",
      link: "https://www.goodreads.com/book/show/35133922-educated",
      tags: ["Memoir", "Education", "Resilience"]
    },
    {
      title: "The Alchemist",
      author: "Paulo Coelho",
      description: "Follow Santiago's journey to find his personal legend and discover that the treasure was within him all along.",
      cover: "https://covers.openlibrary.org/b/isbn/9780062315007-L.jpg",
      link: "https://www.goodreads.com/book/show/865.The_Alchemist",
      tags: ["Dreams", "Journey", "Wisdom"]
    }
  ]
};

// 💬 Motivational messages by mood
const motivationalMessages = {
  spiritual: "📿 May this book bring you peace and spiritual growth",
  romantic: "💕 Let love fill your heart through beautiful stories",
  motivated: "🚀 Time to unlock your potential and achieve greatness!",
  adventurous: "🌍 Ready for an amazing journey of discovery?",
  peaceful: "🌸 Find your inner calm with this peaceful read",
  emotional: "💝 Sometimes the heart needs a good story to heal",
  inspiring: "⭐ Let this book ignite the fire within you!"
};

// 🎯 Main function to suggest a book
function suggestBook() {
  const moodSelect = document.getElementById("moodSelect");
  const mood = moodSelect.value;
  const resultDiv = document.getElementById("bookResult");
  const button = document.getElementById("suggestBtn");

  if (!mood) {
    showAlert("Please select a mood to get your perfect book recommendation! ✨");
    return;
  }

  // Show loading state
  const originalText = button.innerHTML;
  button.innerHTML = '<span>Finding your perfect book... 📚</span>';
  button.disabled = true;

  // Hide previous result
  resultDiv.style.display = "none";

  // Simulate small delay for UX
  setTimeout(() => {
    const moodBooks = books[mood];
    const randomBook = moodBooks[Math.floor(Math.random() * moodBooks.length)];

    // Set book data
    document.getElementById("bookCover").src = randomBook.cover || "https://via.placeholder.com/200x300/e0d7cf/5d4037?text=No+Cover";
    document.getElementById("bookTitle").textContent = randomBook.title;
    document.getElementById("bookAuthor").textContent = `by ${randomBook.author}`;
    document.getElementById("bookDescription").textContent = randomBook.description;
    document.getElementById("bookLink").href = randomBook.link;

    // Tags
    const tagsContainer = document.getElementById("bookTags");
    tagsContainer.innerHTML = "";
    randomBook.tags.forEach(tag => {
      const tagSpan = document.createElement("span");
      tagSpan.className = "tag";
      tagSpan.textContent = tag;
      tagsContainer.appendChild(tagSpan);
    });

    // Show result
    resultDiv.style.display = "block";

    // Show motivational message
    if (motivationalMessages[mood]) {
      showMotivationalMessage(motivationalMessages[mood]);
    }

    // Sparkles!
    createSparkles();

    // Restore button
    button.innerHTML = originalText;
    button.disabled = false;
  }, 800);
}

// 🎉 Sparkle effect
function createSparkles() {
  const container = document.querySelector('.container');
  const count = 10;
  for (let i = 0; i < count; i++) {
    const sparkle = document.createElement('div');
    sparkle.textContent = '✨';
    sparkle.style.position = 'absolute';
    sparkle.style.fontSize = `${Math.random() * 16 + 12}px`;
    sparkle.style.left = `${Math.random() * 100}%`;
    sparkle.style.top = `${Math.random() * 100}%`;
    sparkle.style.opacity = '0';
    sparkle.style.pointerEvents = 'none';
    sparkle.style.zIndex = '10';
    container.appendChild(sparkle);

    sparkle.animate([
      { opacity: 0, transform: 'translateY(0) scale(0)' },
      { opacity: 1, transform: 'translateY(-30px) scale(1) rotate(180deg)' },
      { opacity: 0, transform: 'translateY(-60px) scale(0) rotate(360deg)' }
    ], {
      duration: 2000,
      easing: 'ease-out'
    });

    setTimeout(() => {
      sparkle.remove();
    }, 2000);
  }
}

// 💬 Custom alert
function showAlert(message) {
  const alertDiv = document.createElement('div');
  alertDiv.style.cssText = `
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background: linear-gradient(45deg, #8d6e63, #6d4c41);
    color: white;
    padding: 1.2rem 1.8rem;
    border-radius: 12px;
    box-shadow: 0 10px 30px rgba(0,0,0,0.2);
    font-family: 'Quicksand', sans-serif;
    font-weight: 600;
    z-index: 2000;
    text-align: center;
  `;
  alertDiv.textContent = message;
  document.body.appendChild(alertDiv);
  setTimeout(() => alertDiv.remove(), 2500);
}

// 💬 Motivational toast
function showMotivationalMessage(message) {
  const msgDiv = document.createElement('div');
  msgDiv.style.cssText = `
    position: fixed;
    top: 20px;
    left: 50%;
    transform: translateX(-50%);
    background: rgba(253, 250, 243, 0.95);
    color: #6d4c41;
    padding: 0.8rem 1.6rem;
    border-radius: 30px;
    box-shadow: 0 6px 20px rgba(109, 76, 65, 0.15);
    font-family: 'Quicksand', sans-serif;
    font-weight: 600;
    z-index: 2000;
    border: 1px solid #e0d7cf;
    animation: fadeInOut 3s ease-in-out;
  `;
  msgDiv.textContent = message;
  document.body.appendChild(msgDiv);
  setTimeout(() => msgDiv.remove(), 3000);
}

// 🔧 Add animations via CSS
(function addAnimations() {
  const style = document.createElement('style');
  style.textContent = `
    @keyframes fadeInOut {
      0% { opacity: 0; transform: translateX(-50%) translateY(-10px); }
      10% { opacity: 1; transform: translateX(-50%) translateY(0); }
      90% { opacity: 1; }
      100% { opacity: 0; transform: translateX(-50%) translateY(-10px); }
    }
  `;
  document.head.appendChild(style);
})();

// 🚀 Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  const moodSelect = document.getElementById('moodSelect');
  const button = document.getElementById('suggestBtn');

  // Button click
  button.addEventListener('click', suggestBook);

  // Enter key support
  moodSelect.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') suggestBook();
  });

  // Handle broken images
  document.addEventListener('error', (e) => {
    if (e.target.tagName === 'IMG' && e.target.id === 'bookCover') {
      e.target.src = "https://via.placeholder.com/200x300/e0d7cf/5d4037?text=Book+Cover";
    }
  }, true);
});