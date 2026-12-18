import boysbackdrop from "@/assets/boys-backdrop.jpg.asset.json";
import boysposter from "@/assets/boys-poster.jpg.asset.json";
import reacherbackdrop from "@/assets/reacher-backdrop.jpg.asset.json";
import reacherposter from "@/assets/reacher-poster.jpg.asset.json";
import summerbackdrop from "@/assets/summer-backdrop.jpg.asset.json";
import summerposter from "@/assets/summer-poster.jpg.asset.json";
import ringsbackdrop from "@/assets/rings-backdrop.jpg.asset.json";
import ringsposter from "@/assets/rings-poster.jpg.asset.json";
import invinciblebackdrop from "@/assets/invincible-backdrop.jpg.asset.json";
import invincibleposter from "@/assets/invincible-poster.jpg.asset.json";
import roadhousebackdrop from "@/assets/roadhouse-backdrop.jpg.asset.json";
import roadhouseposter from "@/assets/roadhouse-poster.jpg.asset.json";
import ideabackdrop from "@/assets/idea-backdrop.jpg.asset.json";
import ideaposter from "@/assets/idea-poster.jpg.asset.json";
import saltburnbackdrop from "@/assets/saltburn-backdrop.jpg.asset.json";
import saltburnposter from "@/assets/saltburn-poster.jpg.asset.json";
import airbackdrop from "@/assets/air-backdrop.jpg.asset.json";
import airposter from "@/assets/air-poster.jpg.asset.json";
import tomorrowbackdrop from "@/assets/tomorrow-backdrop.jpg.asset.json";
import tomorrowposter from "@/assets/tomorrow-poster.jpg.asset.json";
import smithbackdrop from "@/assets/smith-backdrop.jpg.asset.json";
import smithposter from "@/assets/smith-poster.jpg.asset.json";
import falloutbackdrop from "@/assets/fallout-backdrop.jpg.asset.json";
import falloutposter from "@/assets/fallout-poster.jpg.asset.json";

export type Title = { id: string; name: string; kind: "series" | "movie"; year: number; genres: string; rating: string; age: string; description: string; image: string; poster: string };
export const titles: Title[] = [
  { ...{"id": "fallout", "name": "Fallout", "kind": "series", "year": 2024, "genres": "Science fiction \u00b7 Adventure", "rating": "7.9", "age": "TV-MA", "description": "The world is a wasteland. The adventure is just beginning. Two hundred years after the apocalypse, a vault dweller leaves the safety of her home to discover an extraordinary new world."}, image: falloutbackdrop.url, poster: falloutposter.url },
  { ...{"id": "boys", "name": "The Boys", "kind": "series", "year": 2019, "genres": "Action \u00b7 Drama", "rating": "8.3", "age": "TV-MA", "description": "In a world where superheroes embrace the darker side of their massive celebrity and fame, The Boys centres on a group of vigilantes known informally as \"The Boys,\" who set out to take down corrupt superheroes with no more than blue collar grit and a willingness to fight dirty."}, image: boysbackdrop.url, poster: boysposter.url },
  { ...{"id": "reacher", "name": "Reacher", "kind": "series", "year": 2022, "genres": "Action \u00b7 Thriller", "rating": "8.1", "age": "TV-MA", "description": "Reacher\u00a0follows Jack Reacher, a veteran military police investigator who has just recently entered civilian life. Reacher is a drifter, carrying no phone and the barest of essentials as he travels the country and explores the nation he once served. When Reacher arrives in the small town of Margrave, Georgia, he finds a community grappling with its first homicide in 20 years. The cops immediately arrest him and eyewitnesses claim to place Reacher at the scene of the crime. While he works to prove his innocence, a deep-seated conspiracy begins to emerge, one that will require Reacher's keen mind and hard-hitting fists to deal with. One thing above all is for sure: They picked the wrong guy to take the fall."}, image: reacherbackdrop.url, poster: reacherposter.url },
  { ...{"id": "summer", "name": "The Summer I Turned Pretty", "kind": "series", "year": 2022, "genres": "Drama \u00b7 Romance", "rating": "5.9", "age": "TV-16", "description": "Belly Conklin is about to turn 16, and she's headed to her favorite place in the world, Cousins Beach, to spend the summer with her family and the Fishers. Belly's grown up a lot over the past year, and she has a feeling that this summer is going to be different than all the summers before."}, image: summerbackdrop.url, poster: summerposter.url },
  { ...{"id": "rings", "name": "The Rings of Power", "kind": "series", "year": 2022, "genres": "Fantasy \u00b7 Adventure", "rating": "7.1", "age": "TV-14", "description": "Set thousands of years before the events of The Lord of the Rings, this epic drama follows an ensemble cast of characters, both familiar and new, as they confront the long-feared re-emergence of evil to Middle-earth."}, image: ringsbackdrop.url, poster: ringsposter.url },
  { ...{"id": "invincible", "name": "Invincible", "kind": "series", "year": 2021, "genres": "Animation \u00b7 Action", "rating": "8.0", "age": "TV-MA", "description": "Based on the eponymous comic book, Invincible revolves around Mark Grayson, a normal teenager except for the fact that his father is the most powerful superhero on the planet. Shortly after his 17th birthday, Mark begins to develop powers of his own and enters into his father's tutelage."}, image: invinciblebackdrop.url, poster: invincibleposter.url },
  { ...{"id": "smith", "name": "Mr. & Mrs. Smith", "kind": "series", "year": 2024, "genres": "Action \u00b7 Comedy", "rating": "5.9", "age": "TV-MA", "description": "Meet the Smiths: two lonely strangers, John and Jane, who have given up their lives and identities to be thrown together as partners \u2013 both in espionage and in marriage."}, image: smithbackdrop.url, poster: smithposter.url },
  { ...{"id": "roadhouse", "name": "Road House", "kind": "movie", "year": 2024, "genres": "Action \u00b7 Thriller", "rating": "6.2", "age": "R", "description": "An ex-UFC fighter takes a job as a bouncer at a Florida Keys roadhouse, only to discover that this paradise is not all it seems."}, image: roadhousebackdrop.url, poster: roadhouseposter.url },
  { ...{"id": "idea", "name": "The Idea of You", "kind": "movie", "year": 2024, "genres": "Romance \u00b7 Drama", "rating": "6.3", "age": "R", "description": "An unexpected romance begins when a single mother meets the lead singer of the hottest boy band on the planet."}, image: ideabackdrop.url, poster: ideaposter.url },
  { ...{"id": "saltburn", "name": "Saltburn", "kind": "movie", "year": 2023, "genres": "Drama \u00b7 Thriller", "rating": "7.0", "age": "R", "description": "A student at Oxford University finds himself drawn into the world of a charming aristocrat and his eccentric family."}, image: saltburnbackdrop.url, poster: saltburnposter.url },
  { ...{"id": "air", "name": "AIR", "kind": "movie", "year": 2023, "genres": "Drama \u00b7 Sport", "rating": "7.4", "age": "R", "description": "Discover the game-changing partnership that brought together a rookie Michael Jordan and Nike\u2019s fledgling basketball division."}, image: airbackdrop.url, poster: airposter.url },
  { ...{"id": "tomorrow", "name": "The Tomorrow War", "kind": "movie", "year": 2021, "genres": "Science fiction \u00b7 Action", "rating": "6.6", "age": "PG-13", "description": "A family man is drafted to fight in a future war where the fate of humanity rests on his ability to confront the past."}, image: tomorrowbackdrop.url, poster: tomorrowposter.url },
];
export const findTitle = (id: string) => titles.find(t => t.id === id) ?? titles[0]!;
export const searchTitles = (query: string) => titles.filter(title => title.name.toLowerCase().includes(query.trim().toLowerCase()));
