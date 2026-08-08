
import Anime from '../models/Anime.js';



const ANLIST_URL="https://graphql.anilist.co"
const ANIME_QUERY=`
query ($search: String) {
  Media (search: $search, type: ANIME) {
    id
    title {
      romaji
    }
    coverImage {
      medium
    }
  }
}
`

export const AnimeController={
    getUnderratedAnime: async(req,res) =>{
        try {
            const data = await Anime.find({underrated_score:{$gt:0}}).sort({underrated_score:-1}).limit(100);
            res.status(200).json(data);
        } catch (error) {
            console.log("Error is:" + error);
        }
        
    },
    saveAnime: async(req,res) =>{
        let animeData = req.body;
        let skipped =0;

        try {
            for(let i=0;i<animeData.length;i++){
                let exists = await Anime.findOne({name:animeData[i].name});
                if(exists){
                    skipped+=1;
                    continue;
                }
                let newAnime = new Anime({
                    name:animeData[i].name,
                    underrated_score:animeData[i].underrated_score,
                    image_url:animeData[i].image_url ? animeData[i].image_url : null
                });
                await newAnime.save();
            
            }
            res.status(200).json({message:"Anime data saved successfully",data:animeData,skipped:skipped});
        
        }catch (error) {
            console.log("Error is:" + error);
            
        }},
    fetchAnimeImage: async(req,res) =>{
        let animeName = req.query.anime_name;
        try {
            let anime = await Anime.findOne({name:animeName});
            if(anime && anime.image_url){
                res.status(200).json({image_url:anime.image_url});
            }else{
                const response = await fetch(ANLIST_URL, {
                    method: 'POST',
                    headers: {'Content-Type': 'application/json',
        'Accept': 'application/json',},
        body: JSON.stringify({ query: ANIME_QUERY, variables: { search: animeName } })})
    
                const data = await response.json();
                return data?.data?.Media?.coverImage?.medium ? res.status(200).json({image_url:data.data.Media.coverImage.medium}) : res.status(404).json({message:"Image not found"});
            }

        } catch (error) {
            console.log("Error is:" + error);
        }


    }
}

