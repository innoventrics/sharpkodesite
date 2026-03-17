import Image from 'next/image';
import Link from 'next/link';
import { FaCalendarAlt, FaFacebook, FaLinkedin, FaTag, FaUserAlt } from 'react-icons/fa';
import { FacebookShareButton, LinkedinShareButton, TwitterShareButton } from 'react-share';
import Reveal from '@/components/common/ScrollAnimation';
import { blogData } from '@/data/blogData';

const BlogDetail = ({ currentBlog }) => {
  const options = { year: 'numeric', month: 'short', day: 'numeric' };

  return (
    <div className="lg:w-[70%]">
      {/* BLOG DETAILS */}
      <Reveal from={50}>
        {/* BLOG IMAGE */}
        <div className="image">
          <Image
            src={currentBlog?.image}
            alt="Blog Image"
            width={1000}
            height={500}
            priority
            className="w-full object-cover max-h-[500px] object-bottom rounded-xl bg-gray-200"
          />
        </div>
      </Reveal>

 

      <h3 className="text-4xl font-semibold  my-3">{currentBlog?.title}</h3>

      {/* BLOG CONTENT */}
      <p
        className="text-lg text-gray-600 text-justify"
        dangerouslySetInnerHTML={{
          __html: currentBlog?.content,
        }}
      />
    </div>
  );
};

export default BlogDetail;
