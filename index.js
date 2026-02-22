import { Agent,run } from "@openai/agents";
import 'dotenv/config'
const agent=new Agent({
    name:'agent',
    instructions:"you are an agent always said hello world"
})
run(agent,"Hey there,My name is furqan safeer").then(result=>{
    console.log(result.finalOutput)
})
