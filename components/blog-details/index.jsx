'use client';

/* eslint-disable react/no-unescaped-entities */
import { useEffect, useState } from 'react';
import { notFound } from 'next/navigation';

import { Breadcrumb } from '@/components/common/Breadcrumb';
import Reveal from '@/components/common/ScrollAnimation';
import Loader from '@/components/common/Loader';

import { BiSearch } from 'react-icons/bi';

import { blogData } from '@/data/blogData';
import useLoader from '@/hooks/useLoader';

import BlogDetail from './BlogDetail';
import BlogCategories from './BlogCategories';
import BlogRelatedPost from './BlogRelatedPost';
import LatestPortfolios from './LatestPortfolios';
import BlogNavigation from './BlogNavigation';

const BlogDetails = ({ blogName }) => {
  const loading = useLoader();

  // State to handle previous, current, and next blog
  const [blogNeighbors, setBlogNeighbors] = useState({
    prevBlog: undefined,
    currentBlog: undefined,
    nextBlog: undefined,
  });

  useEffect(() => {
    if (blogData) {
      const currentBlogIndex = blogData.findIndex(
        (blog) => blog?.title?.toLowerCase() === blogName?.split('-').join(' ')
      );

      if (currentBlogIndex !== -1) {
        const prevBlog = currentBlogIndex > 0 ? blogData[currentBlogIndex - 1] : undefined;
        const currentBlog = blogData[currentBlogIndex];
        const nextBlog =
          currentBlogIndex < blogData.length - 1 ? blogData[currentBlogIndex + 1] : undefined;

        setBlogNeighbors({ prevBlog, currentBlog, nextBlog });
      }
    }
  }, [blogName]);

  if (loading) {
    return <Loader />;
  }

  if (!blogNeighbors?.currentBlog) {
    return notFound();
  }

  return (
    <div>
      <Breadcrumb title={blogName?.split('-').join(' ')} />

      <div className="py-24">
        <div className="container">
          <div className="flex gap-10 flex-col lg:flex-row">
            {/* LEFT SIDE */}
            <BlogDetail currentBlog={blogNeighbors?.currentBlog} />
            {/* LEFT SIDE */}

            {/* RIGHT SIDE */}
            <div className="lg:w-[30%]">
              {/* SEARCH INPUT */}
              {/* SEARCH INPUT */}

            </div>
            {/* RIGHT SIDE */}
          </div>

          {/* NAVIGATION */}
          <BlogNavigation prevBlog={blogNeighbors?.prevBlog} nextBlog={blogNeighbors?.nextBlog} />
        </div>
      </div>
    </div>
  );
};

export default BlogDetails;
