import { useState } from "react";
import Card from "../../components/Cards/index";
import LoaderPage from "../../components/loaderpage/index";
import NoContent from "../../components/NoContent/index";
import ErrorPage from "../Error/index";
import { useAuthorizedQuery } from "../../Hooks/useAuthorizedQuery";
import FormModel from "../../components/FormModel/index";

export default function Home() {
  // state
  const [todo , setTodo] = useState(null)

   // Vars
  const endpoint = "/users/me?populate=todos";
  const queryKey = ["todos"];
 
   // Hooks
  const {query , duplicated} = useAuthorizedQuery(queryKey, endpoint);

  const { data, isLoading, isError } = query;

  const uniqueTodo = duplicated(data?.todos)


  // const { data, isLoading, isError } = useQuery({
  //   queryKey: ["todos"],
  //   queryFn: async () => {
  //     const { data } = await axios.get(base_url + endpoint, {
  //       headers: {
  //         Authorization: `Bearer ${token}`,
  //       },
  //     });
  //     return data.todos || [];
  //   },
  // });

  // const fetchData = async () => {
  //   try {
  //     const { data } = await axios.get(base_url + endpoint, {
  //       headers: {
  //         Authorization: `Bearer ${token}`,
  //       },
  //     });
  //     setTodo(data.todos || []);
  //     console.log(data.todos);
  //   } catch (err) {
  //     console.log(err);
  //   }
  // };

  // useEffect(() => {
  //   fetchData();
  // }, []);

  //  {uniqueTodo.length > 0 ? (
  //   uniqueTodo.map((todo) => (
  //     <Card key={todo.documentId} cyber={todo.cyber} />
  //   ))
  // ) : (
  //   <h1 className="text-center text-white text-2xl font-bold mt-10">
  //     No Todos Found
  //   </h1>
  // )})

  // function
  const openForm = (todo) => {
    setTodo(todo)
  }

  const closeForm = () => {
    setTodo(null)
  }

  return (
    <section>
      <div className="container m-auto">
        {isLoading ? (
          <LoaderPage />
        ) : isError ? (
          <ErrorPage />
        ) : uniqueTodo.length ? (
          uniqueTodo.map((todo) => (
            <Card key={todo.documentId} todo={todo} openForm={openForm} />
          ))
        ) : (
          <NoContent />
        )}
        {todo &&
          <FormModel todo={todo} closeForm={closeForm} />
        }
      </div>
    </section>
  );
}
