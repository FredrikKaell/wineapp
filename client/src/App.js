import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';

import { Navbar } from './components/Navbar';
import Layout from './components/Layout';

import { ReviewPage } from './pages/ReviewPage';
import { ReviewList } from './pages/ReviewList';
import { ReviewDetail } from './pages/ReviewDetails';
import { CreateReview } from './pages/CreateReview';
import { EditComment } from './pages/EditComment';
import { AddAuthor } from './pages/AddAuthor';


function App() {
  return (

    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<div>Wine</div>} />
          <Route path="add-wine" element={<CreateReview />} />
          <Route path="reviews" element={<ReviewList />} />
          <Route path="add-author" element={<AddAuthor />} />
          <Route path="review/:id" element={<ReviewDetail />} />
          <Route path='edit/:id' element={<EditComment />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;