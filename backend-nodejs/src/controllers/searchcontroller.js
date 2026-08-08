import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
dotenv.config();


const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });

export const SearchController = {
    searchwithGemini: async (req, res) => {
        let query = req.query.query;
        try{
            const response = await ai.models.generateContent({
        model: 'gemini-3.1-flash-lite',
        contents: `List 5 anime similar to ${query} in JSON format with name and underrated score only.`,
        config: {
          responseMimeType: 'application/json',
        },
      });
        let data = JSON.parse(response.text)
        res.status(200).json(data);

        }catch(error){
            console.log("Error is:" + error);
            res.status(500).json({ message: 'Internal server error' });
        }
    }
}


