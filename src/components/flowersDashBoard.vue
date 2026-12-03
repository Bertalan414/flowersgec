<script setup>
import { createFlowers, deleteFlowers, getFlowers } from '../api/flowers';
</script>

<script>
export default{
    data(){
        return{
            flowers:[],
            newFlower:{
                id: -1,
                name: "",
                color: "",
                image: "",
                isAngiosperm: false,
            },
        }
    },
    methods:{
        async loadFlowers(){
            this.flowers=await getFlowers();
        },
        async addFlowers(){
            await createFlowers(this.newFlower);
            await this.loadFlowers();
        },
        async destroyFlower(){
            await deleteFlowers(this.flower.id);
            await this.loadFlowers();
        },
        
    },
    mounted(){
        this.loadFlowers();
    },
}

</script>
<template>
    <form @submit.prevent="addFlowers">
        <label for="name">Name:</label>
        <input type="text" v-model="newFlower.name" name="name">
        <label for="color">Color:</label>
        <input type="text" v-model="newFlower.color" name="color">
        <label for="image">Image:</label>
        <input type="text" v-model="newFlower.image" name="image">
        <label for="isAngiosperm">Zárvatermő:</label>
        <input type="checkbox" v-model="newFlower.isAngiosperm" name="isAngiosperm">

        <button type="submit">Beküldés</button>
    </form>
    <table>
        <thead class="">
            <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Color</th>
                <th>Image</th>
                <th>Zárvatermő</th>
            </tr>
        </thead>
        <tbody class="">
            <tr v-for="flower in flowers" :key=flower.id>
                <td>{{ flower.id }}</td>
                <td>{{ flower.name }}</td>
                <td>{{ flower.color }}</td>
                <td><img :src="flower.image" :alt="flower.name"></td>
                <td>{{ flower.isAngiosperm ? "Zárvatermő" : "nyitvatermő" }}</td>
                <td><button v-on:click="destroyFlower(flower.id)">Delete</button></td>
            </tr>
        </tbody>
    </table>

</template>