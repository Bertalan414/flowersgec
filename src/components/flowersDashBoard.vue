<script setup>
import { createFlowers, getFlowers } from '../api/flowers';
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
            this.flowers=await createFlowers();
        }
    },
    mounted(){
        this.loadFlowers();
    },
}

</script>
<template>
    <form>
        <label for="name">Name:</label>
        <input type="text" name="name">
        <label for="color">Color:</label>
        <input type="text" name="color">
        <label for="image">Image:</label>
        <input type="text" name="image">
        <label for="isAngiosperm">Zárvatermő:</label>
        <input type="checkbox" name="isAngiosperm">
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
            </tr>
        </tbody>
    </table>

</template>