
import * as ILink from 'ILink';
import * as ELink from 'ELink';
import * as VariableAppLinks from "./VariableAppLinks.jsx";
import {hexToArray, arrayToHex} from 'hex';



export function render() {
  return page;
}


const page = <div className="page text-page">
  <h2>Server modules</h2>

  <h3>Introduction</h3>
  <p>
    The sandbox also extends into the back end of the platform, allowing users
    to create their own back-end data structures and algorithms for their apps.
  </p>
  <p>
    This is achieved by uploading what is called 'server modules' (SMs),
    which are JS modules with a special file extension, '.sm.js'. The server
    recognizes this file extension and allows the functions exported by the
    module to be called by the client and executed server-side.
  </p>
  <p>
    When a server module function (SMF) is called by a client, the function
    get special privileges to write data to the files in the same home
    directory as the SM, and to read data of private files in that directory.
  </p>
  <p>
    In this tutorial, you will learn the basics of how to use these SMs. 
  </p>

  <h3>Follow along</h3>
  <p>
    Similarly to some of the earlier tutorials, we have also prepared a
    directory for this tutorial which you can upload an edit in order to
    follow along. To do so, run the following command in a terminal opened
    inside the downloaded directory.
  </p>
  <p>
    <code className="command">{[
      'node ./server_interface.js up-web.org -d sm_examples',
    ]}</code>
  </p>
  <p>
    (Or if you already have the program open, just run 'cd sm_examples'
    inside it.) Then run the 'u' command to upload this 'sm_examples' directory.
  </p>
  <p>
    <code className="command">{[
      'sm_examples> u',
    ]}</code>
  </p>
  <p>
    And insert the resulting home directory ID in the following field to get a
    link to the uploaded app.
  </p>
  <p>
    <div className="text-frame">
      <VariableAppLinks key="var-app-links" />
    </div>
  </p>


  <h3>A simple example</h3>
  <p>
    We will now show a short example of using a server module function (SMF) to
    read a private file.
  </p>
  <p>
    Files are private in this system if their name starts with an underscore,
    or if they reside inside a directory that starts with an underscore.
    For instance, if you look inside the
    <ELink key="link-server-dir"
      href="https://github.com/mjdamgaard/up-server-interface/tree/main/up_directories/sm_examples/server"
    >
      sm_examples/server/
    </ELink>
    directory, you will see a file called '_prv_file.txt'. But if you follow
    the link to the server-side files above, after having inserted the home
    directory ID in the field at the end of the previous section, you will not
    see the server/_prv_file.txt file, since it is private.
  </p>
  <p>
    The only way to access a private file, apart from using the
    server_interface.js program (if you are the admin), is to access it via a
    call to an SMF from a module within the same home directory.
  </p>
  <p>
    An example of an SMF that does exactly this can be seen in the
    server/read_prv.sm.js file, which reads:
  </p>
  <p>
    <code className="jsx">{[
      'import {fetchPrivate} from \'query\';\n',
      'import {getRequestingUserID} from \'request\';\n',
      '\n',
      'export async function readFile() {\n',
      '  let userID = getRequestingUserID();\n',
      '  if (userID == "INSERT_YOUR_USER_ID_HERE") {\n',
      '    let text = await fetchPrivate("./_prv_file.txt");\n',
      '    return {text: text};\n',
      '  } else {\n',
      '    return {error: "You do not have permission to read this file."};\n',
      '  }\n',
      '}',
    ]}</code>
  </p>
  <p>
    Note again that the 'sm.js' file extension declares that the file is an
    SM, which allows its exported functions, in this case readFile(),
    to be called by the client.
  </p>
  <p>
    The module can be seen to import two different functions from the built-in
    libraries, 'query' and 'request'. The first of these functions,
    fetchPrivate() is used to make private queries, such as in this case where
    it is used to read server/_prv_file.txt. And
    getRequestingUserID() is used to get the ID of the requesting user, if the
    request contains that information.
  </p>
  <p>
    The way to call an SMF, like this readFile() function, is to use an
    extended path to the given '.sm.js' file where one appends "/callSMF" at
    the end, followed by another segment specifying the name of the given
    SMF, as well as an optional list of segments that will become the
    arguments of the call.
    (Will will also sometimes refer to such extended paths as 'routes.')
  </p>
  <p>
    For example, if you look at the
    <ELink key="link-read-prv-sm"
      href="https://github.com/mjdamgaard/up-server-interface/blob/main/up_directories/sm_examples/ReadFileApp.jsx"
    >
      sm_examples/ReadFileApp.jsx
    </ELink>
    module, you will see that this component displays a button, which when
    clicked, will result in the following call to fetchPrivate().
  </p>
  <p>
    <code className="jsx">{[
      'let {text, error} = await fetchPrivate(\n',
      '  "./server/read_prv.sm.js/callSMF/readFile"\n',
      ');',
    ]}</code>
  </p>
  <p>
    This client-side call to fetchPrivate() will
    result in the readFile() SMF to be called an executed server-side, with
    information about the requesting user's ID.
  </p>
  <p>
    The only step left is then for
    you to edit the string in server/read_prv.sm.js that says
    "INSERT_YOUR_USER_ID_HERE" and replace it
    with your own user ID. (Your user ID is displayed when you log into the
    server_interface.js program, or on your 'Account' page accessed by the
    user menu at the top right of the website.)
    If you do this, and re-upload your directory, you will now see that
    your app displays the contents of the file after you click the
    button, provided that you are logged in as the right user.
    And unless you have edited the file (which you are free to try), these
    file contents should read: "I am a private text from a private file."
  </p>
  <p>
    You now know how to create an SMF that can be called from the
    client-side app and executed server-side.
  </p>


  <h3>Query functions</h3>
  <p>
    Apart from fetchPrivate() which you saw in the previous section, the
    built-in 'query' library also contains a fetch() function and a post()
    function. All these three functions can be used both client-side and
    server-side, and they each have a different levels of permissions.
  </p>
  <p>
    The post() function will allow you both to write to files, and to read from
    private files as well as public ones. The fetchPrivate() function, on the
    other hand, will not allow you write to files, but will still allow you to
    read from any file. And lastly, fetch() will only allow you to read from
    public files, and it will also not provide any information about the
    requesting user to the server, which means that the getRequestingUserID()
    function from before will return undefined.
  </p>
  <p>
    The increased permissions of post() and fetchPrivate() also come with the
    requirements that the same permissions are already present when they
    are called. For instance, an SMF that tries to call post() will throw an
    error if it was called by either fetch() or fetchPrivate(). And an SMF that
    tries to call fetchPrivate() will throw if it was called by fetch().
    Additionally, post() and fetchPrivate() will also both throw if called
    client-side when the user is not logged in.
  </p>
  <p>
    It is also worth noting that the post() function accepts a second argument,
    after the route argument, which can be used to supply any kind data,
    including serializable objects, to the query. In particular for "/callSMF"
    routes, this post data can be used to supply an array of arguments to the
    given SMF.
  </p>



  <h3>Database table files</h3>
  <p>
    While you can create while you can make an SMF create or write to text
    files, it is not recommended, since the changes will be discarded as soon
    as you use the server_interface.js program to update your directory again.
    Instead you can use a special type of files called 'database table
    files,' whose contents the server_interface.js program will ignore when
    you update your directory (as long as you do not move or rename the file).
  </p>
  <p>
    A database table file is a file that implements a database relation
    similarly to a
    <ELink key="link-sql" href="https://www.w3schools.com/sql/sql_intro.asp" >
      SQL
    </ELink>
    table (using the
    <ELink key="link-InnoDB"
      href="https://dev.mysql.com/doc/refman/9.7/en/innodb-introduction.html"
    >
      InnoDB
    </ELink>
    engine.)
    Its contents are not read from or written to it directly, but is instead
    accessed via queries.
    Similarly to the "/callSMF" routes that we introduced above, the queries
    to database table files are also made by appending instructions to the
    file path.
  </p>
  <p>
    For instance, suppose we have a database table file called 'posts.att'.
    (The '.att' file extension can be used to store texts, as we will see
    in a moment.)
    The entries/rows of this 'posts' table can then be fetched via the
    following kind of route,
  </p>
  <p>
    <code className="jsx">{[
      'let text = await fetch(\n',
      '  "DIRECTORY_PATH/posts.att/entry/k/ENTRY_KEY"\n',
      ');',
    ]}</code>
  </p>
  <p>
    where "DIRECTORY_PATH" is a placeholder for the path to the directory where
    the 'posts.att' file is located, and "ENTRY_KEY" as a placeholder for a
    unique hexadecimal string that identifies the given entry/row of the table. 
  </p>
  <p>
    Or if you want to insert an entry, you can use the following kind of route
    (with upper snake case placeholders appropriately replaced).
  </p>
  <p>
    <code className="jsx">{[
      'let entryKey = await post(\n',
      '  "DIRECTORY_PATH/posts.att/insert",\n',
      '  "CONTENT_TEXT_OF_THE_NEW_POST",\n',
      ');',
    ]}</code>
  </p>
  <p>
    (The 'a' in '.att' stands for 'auto-increment key', meaning that if you do
    not specify the key of a new entry when inserting it, one will
    automatically be generated, and returned by the query.)
  </p>
  <p>
    CAUTION: Do not move or rename a database table file once it contains data,
    unless you have already extracted all the data from it that you
    need, since the server_interface.js program will treat this as a file
    deletion when you re-upload the directory, and will remove the server-side
    file along with all its data.
  </p>


  <h4>ATT files</h4>
  <p>
    The '.att' files implement simple database tables that store texts. ATT
    stands for "Auto-increment key Text Tables." Their equivalent in SQL would
    look as follows,
  </p>
  <p>
    <code className="sql">{[
      'CREATE TABLE AutoKeyTexts (\n',
      '  entry_key BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,\n',
      '  entry_payload TEXT\n',
      ')',
    ]}</code>
  </p>
  <p>
    except that the "entry_key" is always a hexadecimal string
    rather than a decimal number in the API of the queries.
  </p>
  <p>
    We have already seen examples of the "/entry" and "/insert" queries above,
    which respectively fetch an existing entry/row and insert a new one. You
    can also delete a given entry with a "/delete" query, as in the following
    example.
  </p>
  <p>
    <code className="jsx">{[
      'let wasDeleted = await post(\n',
      '  "DIRECTORY_PATH/posts.att/delete/k/ENTRY_KEY",\n',
      ');',
    ]}</code>
  </p>
  <p>
    And you can fetch several entries/rows at once using a "/list" query, as
    in the following example, which also shows how the return value is a
    two-dimensional array where each row contains the key and the text payload
    of the given entry.
  </p>
  <p>
    <code className="jsx">{[
      'let list = await fetch(\n',
      '  "DIRECTORY_PATH/posts.att/list"\n',
      ');\n',
      '// list: [\n',
      '//   ["ENTRY_KEY_0", "TEXT_PAYLOAD_0"],\n',
      '//   ["ENTRY_KEY_1", "TEXT_PAYLOAD_1"],\n',
      '//   ..."\n',
      '// ]',
    ]}</code>
  </p>
  <p>
    The "/list" queries can also take an optional list of parameters,
    which appended after the "/list" segment in segment pairs of
    "/PARAMETER_NAME/PARAMETER_VALUE".
    For instance, if you want to use a different offset for the list query, and
    start at e.g. the 100th entry in the list, you can append "/o/100" to the
    route, like so.
  </p>
  <p>
    <code className="jsx">{[
      'let list = await fetch(\n',
      '  "DIRECTORY_PATH/posts.att/list/o/100"\n',
      ');\n',
      '// list: [\n',
      '//   ["ENTRY_KEY_100", "TEXT_PAYLOAD_100"],\n',
      '//   ["ENTRY_KEY_101", "TEXT_PAYLOAD_101"],\n',
      '//   ..."\n',
      '// ]',
    ]}</code>
  </p>
  <p>
    The 'o' parameter thus stands for 'offset,' its values represent (decimal
    and zero-indexed) offset values, with a default value of 0.
  </p>
  <p>
    There is also an 'n' parameter, which represents a maximal (decimal) number
    of entries/rows you wish to receive. And there are 'lo' and 'hi' parameters,
    which respectively put a lower and a upper limit on the hexadecimal entry
    key. And lastly, there is a boolean 'd' parameter that determines if the
    list should be in descending order.
  </p>
  <p>
    So for example, if you want to fetch a descending list of all entries with
    keys in the interval between "8888" and "aaaa", and you want skip the first
    100 entries in this interval, and want to limit by 1000 entries at most,
    you can use the following query.
  </p>
  <p>
    <code className="jsx">{[
      'let list = await fetch(\n',
      '  "DIRECTORY_PATH/posts.att/list/d/1/lo/8888/hi/aaaa/o/100/n/1000"\n',
      ');',
    ]}</code>
  </p>
  <p>
    Note that these parameter segments should always come in adjacent
    name--value pairs, such that every odd segment is a name and every even
    segment is a corresponding value. But apart from that, the order of the
    parameter segments does not matter. And for the "/list" queries, all the
    parameters are optional.
  </p>


  <h4>BT files</h4>
  <p>
    There are also database table files that store binary columns of data, in
    particular the '.bt' files, where BT stands for "Binary key Table."
    Their SQL equivalents are tables of the following form.
  </p>
  <p>
    <code className="sql">{[
      'CREATE TABLE BinaryKeyEntries (\n',
      '  entry_key VARBINARY(255) NOT NULL,\n',
      '  entry_payload VARBINARY(255) NOT NULL DEFAULT "",\n',
      '  PRIMARY KEY (\n',
      '    entry_key,\n',
      '    entry_payload\n',
      '  )\n',
      ')',
    ]}</code>
  </p>
  <p>
    These tables thus have both a binary entry key and a binary payload.
    (A binary payload column is regarded as the standard, which is why the
    file extension only refers to the fact that the key column is binary.)
  </p>
  <p>
    The the '.bt' files support the same types of queries as the '.att'
    files, namely "/insert", "/delete", "/entry", and "/list", and with a
    similar set of parameters. But the main difference is that the API expects
    the entry keys to be hexadecimal strings (which are converted to binary
    strings when stored), and similarly for the entry payloads, with a maximal
    length of 2×255. Also, the entry key is a mandatory parameter for "/insert"
    queries. 
  </p>
  <p>
    An "/insert" and an "/entry" query to a '.bt' file could thus look as
    follows.
  </p>
  <p>
    <code className="jsx">{[
      'await post(\n',
      '  "DIRECTORY_PATH/my_binary_data.bt/insert/k/1a1a1a1a",\n',
      '  "2b2b2b2b",\n',
      ');\n',
      'let payload = await fetch(\n',
      '  "DIRECTORY_PATH/my_binary_data.bt/entry/k/1a1a1a1a"\n',
      '); // returns "2b2b2b2b"',
    ]}</code>
  </p>
  <p>
    However, being able to insert raw hexadecimal strings manually is not very
    useful on its own, which is why we also offer a built-in library called
    'hex', which allows you to convert primitive data values into hexadecimal
    strings and back, and even allows you to convert whole arrays of primitive
    data at a time.
  </p>
  <p>
    To give an example, suppose you want a table of movies, identified by a
    title and a year, and you want to store a floating-point rating score 
    for each movie, going from -10 to 10, and with a precision of 2 bytes,
    along with the number of users who has rated the movie. You can achieve
    this by using the functions arrayToHex() and hexToArray() as follows.
  </p>
  <p>
    <code className="jsx">{[
      'import {post, fetch} from \'query\';\n',
      'import {arrayToHex, hexToArray} from \'hex\';\n',
      '\n',
      'export async function example() {\n',
      '  let movieKeyArr = ["The Matrix", 1999];\n',
      '  let keyTypeArr  = ["string", "uint(2)"];\n',
      '  let payloadArr     = [7.4, 123456];\n',
      '  let payloadTypeArr = ["float(-10,10,2)", "uint(4)"];\n',
      '\n',
      '  let movieKeyHex = arrayToHex(movieKeyArr, keyTypeArr);\n',
      '  let payloadHex  = arrayToHex(payloadArr, payloadTypeArr);\n',
      '\n',
      '  await post(\n',
      '    "DIRECTORY_PATH/movie_ratings.bt/insert/k/" + movieKeyHex,\n',
      '    payloadHex,\n',
      '  );\n',
      '  payloadHex = await fetch(\n',
      '    "DIRECTORY_PATH/my_binary_data.bt/entry/k/" + movieKeyHex\n',
      '  ); // returns the same payloadHex string as was inserted\n',
      '\n',
      '  payloadArr = hexToArray(payloadHex, payloadTypeArr);\n',
      '  // returns [7.4, 123456] (approximately)\n',
      '}',
    ]}</code>
  </p>
  <p>
    With this 'hex' library, you can thus implement a wide range of database
    tables. We will return to this library and give a brief overview of the
    different available types below.
  </p>


  <h4>BBT files</h4>
  <p>
    The last file type we want to highlight here, is that of '.bbt' files,
    where BBT stands for "Binary key, Binary score Table." These files are
    useful when you have a list of entries, each with a unique key, and you
    also want to be able to sort them with respect to a different parameter,
    i.e. a "score."
  </p>
  <p>
    For example, if you have a large list of user posts and you want to sort
    these with respect to their number of likes, and want to be able to query
    directly for the top n most liked posts, you can use a BBT file as in the
    following example.
  </p>
  <p>
    <code className="jsx">{[
      'import {post, fetch} from \'query\';\n',
      'import {valueToHex} from \'hex\';\n',
      '\n',
      '// Insert some text in an ATT file and let the returned ID serve as\n',
      '// the ID of the post.\n',
      'let text = "SOME_TEXT";\n',
      'let postID = await post("DIRECTORY_PATH/posts.att/insert", text);\n',
      '\n',
      '// Insert this postID in a BBT file along with some number of likes,\n',
      '// say 5.\n',
      'let likesHex = valueToHex(5, "uint(4)");\n',
      'await post(\n',
      '  "DIRECTORY_PATH/liked_posts.bbt/insert/k/" + postID +\n',
      '  "/s/" + likesHex\n',
      ');\n',
      '\n',
      '// Fetch the same entry.\n',
      'await fetch("DIRECTORY_PATH/liked_posts.bbt/entry/k/" + postID);\n',
      '// returns [likesHex, payloadHex], where payloadHex = "" in this case.\n',
      '\n',
      '// Fetch a list of entries sorted by their entry key (postID) in\n',
      '// descending order.\n',
      'await fetch(\n',
      '  "DIRECTORY_PATH/liked_posts.bbt/list/d/1"\n',
      ');\n',
      '// returns [\n',
      '//   ["NEWEST_POST_ID", "LIKE_NUMBER_HEX", "EMPTY_PAYLOAD_HEX"],\n',
      '//   ["SECOND_NEWEST_POST_ID", "LIKE_NUMBER_HEX", "EMPTY_PAYLOAD_HEX"],\n',
      '//   ..."\n',
      '// ]',
      '\n',
      '// Fetch a list ordered by likes instead, in descending order.\n',
      'await fetch(\n',
      '  "DIRECTORY_PATH/liked_posts.bbt/list/s/1/d/1"\n',
      ');\n',
      '// returns [\n',
      '//   ["MOST_LIKED_POST_ID", "LIKE_NUMBER_HEX", "EMPTY_PAYLOAD_HEX"],\n',
      '//   ["SECOND_MOST_LIKED_POST_ID", "LIKE_NUMBER_HEX", "EMPTY_PAYLOAD_HEX"],\n',
      '//   ..."\n',
      '// ]',
    ]}</code>
  </p>
  <p>
    The important takeaways from this example is that BTT files have an extra
    's' parameter when inserting an entry, which represents a "score" value
    for the entry. And for 'list' queries, there is also an boolean 's'
    parameter, which in this case determines if the list should be ordered with
    respect to the score value rather than the entry key.
  </p>


  <h4>Multiple tables in one file</h4>
  <p>
    It is also possibly to store multiple distinct lists in one table file by
    using an additional 'l' parameter, which we have not yet introduced.
    This 'l' parameter represents a "list ID," and serves as an initial prefix
    to the entry keys in the table file.
  </p>
  <p>
    For instance, if we take the example above of storing posts in a BBT file,
    but now want to group all posts into distinct lists depending on the wall
    that the posts were posted to, we can do so by including an additional 'l'
    parameter in all the relevant routes, and assign it the ID of the given
    post wall. For example, the insert query from the previous example would
    turn into the following instead.
  </p>
  <p>
    <code className="jsx">{[
      'await post(\n',
      '  "DIRECTORY_PATH/liked_posts.bbt/insert/l/WALL_ID/k/" + postID +\n',
      '  "/s/" + likesHex\n',
      ');',
    ]}</code>
  </p>
  <p>
    We thus simply prepend "/l/WALL_ID" to the parameters of the query, where
    "WALL_ID" is the given ID for the post wall, and the same goes for all the
    other queries.
  </p>
  <p>
    The advantage of using this list ID ('l') parameter is that whenever you
    make a 'list' query, only the entries for the given list ID will be
    returned, including when querying for a score-ordered list (i.e. with a
    truthy 's' parameter). 
  </p>
  <p>
    Note that if omitting the 'l' parameter, it will simply take its default
    value, which is an empty string. You can therefore never query for more
    than one list at a time.
  </p>



  <h3>The 'hex' library</h3>
  <p>
    As we have already seen some examples of above, the 'hex' library exports
    functions arrayToHex() and hexToArray(), which can be used to convert a
    whole array of primitive values into a single hexadecimal string and back. 
    And in case you only want to convert a single primitive value into a
    hexadecimal string and back, you can use valueToHex() and hexToValue()
    instead, also exported by the same library.
  </p>
  <p>
    In this section, we now go over some of the different data types that are
    supported by these functions, and how these datatypes are collated.
  </p>
  <p>
    First of all we have the "string" type, which is of course used to convert
    any string into its corresponding hexadecimal representation. The binary
    encoding used is UFT-8, and the strings are thus collated in alphanumerical
    order with respect to this encoding.
  </p>
  <p>
    There is also a "hex-string" data type used for encoding hexadecimal
    strings. This is obviously not useful when encoding singular values, but
    when using arrayToHex() and hexToArray(), this data type allows you to
    encode hexadecimal strings together with other values.  
  </p>
  <p>
    We also have a "hex-int" data type, which is used to for hexadecimal
    strings as well, but rather than using alphanumerical collation, the
    "hex-int" data type collates the strings according to their numerical
    values. (Any leading zeros will be removed before the conversion.)
    For example, "1000" will be collated as greater than "20" for the "hex-int"
    type, whereas for the "hex-string" type, "1000" is considered less than
    "20".
  </p>
  <p>
    We of course also have regular integer data types, which includes
    both signed and unsigned integers. The signed integer types are of the form
    "int(n)", where 'n' is a placeholder for an integer between 1 and 6
    (inclusive), which determines the number of bytes used to store the
    integer. And similarly, the unsigned integer types are of the form
    "uint(n)".
  </p>
  <p>
    Lastly there are the floating-point value types, which are of the form
    "float(lo?, hi?, n)", where the question marks denote that the given
    parameter is optional and can be omitted, namely by substituting it for an
    empty string. (The spaces after the commas can also be omitted.)
    The 'lo' parameter is a (signed) floating-point number which,
    if included, puts a lower limit on the range. And similarly, the 'hi'
    parameter, if included, puts an upper limit on the range. Lastly, the 'n'
    parameter is once again an integer between 1 and 6, which in this case
    determines the number of bytes used to store the fraction of the
    floating-point number.
  </p>



  <h3>Transactions</h3>
  <p>
    If an SMF makes several queries to database table files in a row, it is
    often useful to be able to gather these queries into a single transaction,
    such that the queries either all succeed or all fail.
  </p>
  <p>
    For example, in the example above showcasing the BBT files, we first
    inserted the text of a new post in an ATT file, then inserted the
    associated number of likes in a BBT file. However, there is no guarantee
    that an SMF will run to completion from beginning to end, especially since
    the client might run out of resource tokens (also referred to as "gas") in
    the middle of the execution. Thus, it might happen that a post text will be
    inserted, but the entry in the BBT table which makes the post visible on
    the given wall will never be inserted.
  </p>
  <p>
    In order to prevent such data inconsistency, one can use the 'connection'
    library, which exports a getConnection() function to get a database
    connection with which to start new transactions. In this section, we
    will cover the most basic uses of this function.
  </p>
  <p>
    If we take the example of inserting a new post together with a like number
    (which should start at zero when the post is submitted), an SMF that does
    this in a consistent way can be defined as follows.
  </p>
  <p>
    <code className="jsx">{[
      'import {getConnection} from \'connection\';\n',
      'import {post} from \'query\';\n',
      'import {valueToHex} from \'hex\';\n',
      '\n',
      'export async function submitPost(text) {\n',
      '  // Get a connection with a new transaction started.\n',
      '  let conn = await getConnection(5000, true);\n',
      '  let options = {connection: conn};\n',
      '  \n',
      '  // Pass the connection as the third \'options\' argument to post()\n',
      '  // when inserting the text and the initial like number (0).\n',
      '  let postID = await post(\n',
      '    "DIRECTORY_PATH/posts.att/insert", text, options\n',
      '  );\n',
      '  let likesHex = valueToHex(0, "uint(4)");\n',
      '  await post(\n',
      '    "DIRECTORY_PATH/liked_posts.bbt/insert/k/" + postID +\n',
      '      "/s/" + likesHex,\n',
      '    undefined, options\n',
      '  );\n',
      '  // End the connection, which also commits the transaction.\n',
      '  conn.end();\n',
      '}',
    ]}</code>
  </p>
  <p>
    As shown here, getConnection() thus returns a connection object, which can
    be passed to the query functions, fetch(), fetchPrivate(), and post(),
    through an additional 'options' argument. For post(), the 'options'
    argument is the third argument, whereas it is the second argument for
    fetch() and fetchPrivate().
  </p>
  <p>
    The first argument of getConnection() is the maximal number of milliseconds
    to wait for the connection before failing. And the second (optional)
    argument is a boolean value for whether to automatically start a new
    transaction as the beginning. Otherwise, transactions can be started by
    calling conn.startTransaction(). And more importantly, a transaction can be
    either committed or rolled back by calling conn.commit() or conn.rollback(),
    respectively.
  </p>
  <p>
    The getConnection() function also has a third optional 'lockName' argument,
    which, if defined, makes the function call wait for a lock of the given
    name as well. This is useful when you not only want the queries of the
    transaction either fail or succeed as a group, but you also want to prevent
    other similar transactions to happen at the same time, in parallel. By
    using locks, you can thus make transactions wait for one another.
  </p>
  <p>
    For example, if we want to define an SMF for users to submit a like to a
    given post, call it likePost(), we need to first fetch the current number
    of likes in order to calculate the new number of likes (increasing the
    number by 1). However, if two calls to likePost() are allowed to run in
    parallel, they might both fetch the same initial number of likes, before
    either of them has posted the new like number, and thus end up posting the
    same final number of likes, only increasing the number by 1 rather than 2.
    Therefore, we need to be able to make them wait for one another, and this
    can achieved by using the 'lockName' argument as follows.  
  </p>
  <p>
    <code className="jsx">{[
      'import {getConnection} from \'connection\';\n',
      'import {fetch, post} from \'query\';\n',
      'import {valueToHex, valueFromHex} from \'hex\';\n',
      'import {verifyType} from \'type\';\n',
      '\n',
      'export async function submitLike(postID) {\n',
      '  // Verify that postID is a hexadecimal string.\n',
      '  verifyType(postID, "hex");\n',
      '  \n',
      '  // Get a connection, with a new transaction, and an acquired lock.\n',
      '  let conn = await getConnection(5000, true, "likes");\n',
      '  let options = {connection: conn};\n',
      '  \n',
      '  // Fetch the current number of likes, then post the same entry with\n',
      '  // the number of likes increased by 1.\n',
      '  let [likesHex] = await fetch(\n',
      '    "DIRECTORY_PATH/liked_posts.bbt/entry/k/" + postID, options\n',
      '  );\n',
      '  let likes = valueFromHex(likesHex, "uint(4)");\n',
      '  let newLikesHex = valueToHex(likes + 1, "uint(4)");\n',
      '  await post(\n',
      '    "DIRECTORY_PATH/liked_posts.bbt/insert/k/" + postID +\n',
      '      "/s/" + newLikesHex,\n',
      '    undefined, options\n',
      '  );\n',
      '  \n',
      '  // End the connection, which also commits the transaction, and\n',
      '  // releases the lock.\n',
      '  conn.end();\n',
      '}',
    ]}</code>
  </p>
  <p>
    (This implementation does not prevent a user from liking the same post
    more than once. In order to prevent this, one might utilize
    an additional BT file to keep track of which users has liked which posts.) 
  </p>
  <p>
    Here we thus let getConnection() wait until it can get a lock called
    "likes" before it returns. And only when we finally call conn.end() will
    this lock be released again, allowing other calls to submitLike() to
    continue.   
  </p>
  <p>
    All lock names, such as "likes" in this case, will automatically get the ID
    of the given home directory prefixed to it, which means that locks acquired
    from two different home directories will not block each other, but locks
    acquired from SMs within the same home directory will, even if they are
    located within different subdirectories.   
  </p>




  <footer className="prev-and-next-link">
    <div className="prev-link">
      <ILink key="link-tut-2-3" href="../jsx-components">
        Previous tutorial
      </ILink>
    </div>
    <div className="next-link">
      <ILink key="link-tut-5-2" href="../server-modules">
        Next tutorial
      </ILink>
    </div>
  </footer>
</div>;
