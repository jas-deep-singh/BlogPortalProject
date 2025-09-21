import React from "react";
import { InputFields, Button, RealTimeEditor } from "../index";
import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { createUserBlog, deleteUserBlogImage, updateUserBlog, uploadUserBlogImage } from "../../redux/blogSlice";
import blogServices from "../../appwrite/blogServices";
import { useCallback, useEffect } from "react";

function AddBlog({ blog }) {
  const { register, handleSubmit, getValues, control, watch, setValue } = useForm({
    defaultValues: {
      title: blog?.title || '',
      content: blog?.content || ''
    }
  });
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const userData = useSelector((state) => state.auth.userData);
  const { error, isLoading } = useSelector((state) => state.blog);

  const slugTransform = useCallback((value) => {
    if (value && typeof value === 'string') {
      return value.trim().toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "")
    }
  }, [])

  useEffect(() => {
    const subscription = watch((value, { name }) => {
      if (name === 'title') {
        setValue('slug', slugTransform(value.title), { shouldValidate: true })
      }
    })
    return () => {
      subscription.unsubscribe()
    }
  }, [watch, slugTransform, setValue])

  const submit = (data) => {
    if (blog) {
      if (data.image[0]) {
        dispatch(uploadUserBlogImage(data.image[0])).then((res) => {
          if (res.payload) {
            dispatch(deleteUserBlogImage(blog.coverImageId));
            dispatch(updateUserBlog({ blogId: blog.$id, ...data, coverImageId: res.payload.$id })).then((result) => {
              if (result.payload) {
                navigate('/');
              }
            });
          }
          else {
            dispatch(updateUserBlog({ ...data })).then((result) => {
              if (result.payload) {
                navigate('/');
              }
            });
          }
        });
      }
    }
    else {
      if (data.image[0]) {
        dispatch(uploadUserBlogImage(data.image[0])).then((res) => {
          if (res.payload) {
            dispatch(createUserBlog({ ...data, coverImageId: res.payload.$id, userId: userData.$id }));
            navigate('/');
          }
        });
      }
    }

  }
  return (
    <div className="min-h-screen w-full bg-gray-50 dark:bg-gray-900 flex justify-center py-10 px-4">
      <div className="w-full max-w-4xl bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 space-y-8">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100">
          {blog ? "Edit Your Blog" : "Create a Blog"}
        </h1>

        {error && (
          <div className="p-3 rounded-lg bg-red-100 text-red-700 border border-red-400">
            {error}
          </div>
        )}

        <form className="space-y-8" onSubmit={handleSubmit(submit)}>
          <InputFields
            label="Blog Title"
            type="text"
            className="dark:bg-gray-700 dark:border-gray-600"
            {...register("title", { required: true })}
          />
          <InputFields
            label="Slug"
            type="text"
            className="dark:bg-gray-700 dark:border-gray-600"
            {...register("slug", { required: true })}
            onInput={(e) => {
              setValue("slug", slugTransform(e.currentTarget.value), { shouldValidate: true });
            }}
          />

          <div>
            <label className="block mb-2 text-lg font-semibold text-gray-700 dark:text-gray-200">
              Add Image
            </label>
            <input
              type="file"
              accept="image/jpg, image/png, image/jpeg, image/gif"
              className="w-full text-gray-700 dark:text-gray-200 
                         border border-gray-300 dark:border-gray-600 
                         rounded-lg p-3 bg-gray-50 dark:bg-gray-700
                         cursor-pointer focus:outline-none"
              {...register("image", { required: !blog })}
            />
          </div>
          {blog && (
            <div className="w-full mb-4">
              <img src={blogServices.previewBlog(blog.coverImageId)} alt={blog.title}
                className="rounded-xl"
              />
            </div>
          )}

          <RealTimeEditor
            label="Content"
            defaultValue={getValues('content')}
            control={control}
          />

          <div className="flex justify-between gap-4">
              <Button
                type="submit"
                data-action="publish"
                bgColor="bg-purple-600"
                transition="hover:bg-purple-500 transition"
                rounded="rounded-lg"
                className="text-white px-6 py-2 font-medium shadow-md flex items-center gap-2"
                disabled={isLoading}
              >
                {isLoading ? (
                  <span className="animate-spin border-2 border-white border-t-transparent rounded-full w-4 h-4"></span>
                ) : (
                  blog ? "Update" : "Publish"
                )}
              </Button>
            
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddBlog;
