import { useState } from 'react'

const useBooks = () => {
  const [books] = useState([
    {
      id: 1,
      title: "The Alchemist",
      author: "Paulo Coelho",
      year: 1988,
      genre: "Inspirational Fiction",
      description: "A magical story about following your dreams and discovering your personal legend through an unforgettable journey.",
      fullDescription: "The Alchemist follows Santiago, a young Andalusian shepherd who dreams of finding treasure in Egypt. Along his journey, he meets a series of people who teach him about the importance of following one's dreams and listening to one's heart. This enchanting novel combines mysticism, wisdom, and adventure in a story that speaks to the dreamer in all of us. It's a tale about the essential wisdom of listening to our hearts, recognizing opportunity, and following our dreams.",
      pages: 163,
      isbn: "978-0-06-112241-5",
      publisher: "HarperOne"
    },
    {
      id: 2,
      title: "The Power of Now",
      author: "Eckhart Tolle",
      year: 1997,
      genre: "Self-Help",
      description: "A transformative guide to spiritual enlightenment and living in the present moment with mindfulness and joy.",
      fullDescription: "The Power of Now shows readers how to recognize themselves as the creators of their own pain, and how to have a pain-free identity by living fully in the present. Tolle's message is simple: living in the now is the truest path to happiness and enlightenment. This book offers practical teachings and exercises to help readers experience the joy and peace that comes from living in the present moment, free from the burden of past regrets and future anxieties.",
      pages: 236,
      isbn: "978-1-57731-152-2",
      publisher: "New World Library"
    },
    {
      id: 3,
      title: "Wonder",
      author: "R.J. Palacio",
      year: 2012,
      genre: "Young Adult",
      description: "An uplifting story about kindness, acceptance, and the extraordinary power of ordinary people to change lives.",
      fullDescription: "Wonder tells the story of August Pullman, a boy with facial differences who enters fifth grade, attending a mainstream elementary school for the first time. The book follows August's journey as he navigates the challenges of fitting in, making friends, and dealing with the stares and comments of others. It's a powerful story about courage, friendship, and the importance of choosing kindness. The novel beautifully illustrates how one person's strength and kindness can inspire an entire community.",
      pages: 315,
      isbn: "978-0-375-86902-0",
      publisher: "Knopf Books for Young Readers"
    },
    {
      id: 4,
      title: "The Happiness Project",
      author: "Gretchen Rubin",
      year: 2009,
      genre: "Self-Improvement",
      description: "A delightful memoir about one woman's year-long quest to discover what truly makes life happier and more meaningful.",
      fullDescription: "In The Happiness Project, Gretchen Rubin chronicles her adventures during the year she spent test-driving the wisdom of the ages, current scientific research, and lessons from popular culture about how to be happier. Each month, she pursued a different set of resolutions: give proofs of love, quit nagging, act more energetic, keep a gratitude notebook, and more. This witty and insightful book offers practical advice and inspiration for anyone seeking to cultivate more joy and satisfaction in their daily life.",
      pages: 301,
      isbn: "978-0-06-158326-1",
      publisher: "Harper"
    },
    {
      id: 5,
      title: "Big Magic",
      author: "Elizabeth Gilbert",
      year: 2015,
      genre: "Creativity",
      description: "An inspiring exploration of creativity, courage, and the fascinating ways ideas come to life in our world.",
      fullDescription: "Big Magic is a fascinating exploration of creativity and the mysterious nature of inspiration. Gilbert examines the attitudes, approaches, and habits we need in order to live our most creative lives. She discusses the challenges and rewards of creative living, offering insights into the mysterious nature of inspiration and urging readers to embrace curiosity over fear. This book is a call to arms for anyone who has ever wanted to live a creative life but has been held back by fear, self-doubt, or practical concerns.",
      pages: 276,
      isbn: "978-1-59463-371-7",
      publisher: "Riverhead Books"
    },
    {
      id: 6,
      title: "Harry Potter and the Philosopher's Stone",
      author: "J.K. Rowling",
      year: 1997,
      genre: "Fantasy",
      description: "The first book in the magical Harry Potter series about a young wizard's adventures.",
      fullDescription: "Harry Potter lives with his abusive aunt and uncle until the day he receives a letter that changes his life forever. He learns that he is a wizard and has been accepted to Hogwarts School of Witchcraft and Wizardry. Harry discovers a world of magic and friendship, but also learns that his parents were killed by the dark wizard Voldemort, who mysteriously failed to kill Harry as a baby. This enchanting tale of friendship, courage, and the triumph of good over evil has captured the hearts of millions of readers worldwide.",
      pages: 223,
      isbn: "978-0-7475-3269-9",
      publisher: "Bloomsbury"
    }
  ])

  const getBookById = (id) => {
    return books.find(book => book.id === parseInt(id))
  }

  const getAllBooks = () => {
    return books
  }

  return {
    books,
    getBookById,
    getAllBooks
  }
}

export default useBooks
