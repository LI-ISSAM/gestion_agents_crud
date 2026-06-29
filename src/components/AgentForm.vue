<template>

    <div>

        <h2>{{ editing ? "Modifier Agent" : "Ajouter Agent" }}</h2>

        <form @submit.prevent="saveAgent">

            <div>
                <label>Nom</label>
                <input v-model="agent.nom" required />
            </div>

            <div>
                <label>Prénom</label>
                <input v-model="agent.prenom" required />
            </div>

            <div>
                <label>Email</label>
                <input v-model="agent.email" type="email" required />
            </div>

            <div>
                <label>Téléphone</label>
                <input v-model="agent.telephone" />
            </div>

            <button type="submit">
                {{ editing ? "Modifier" : "Ajouter" }}
            </button>

            <button v-if="editing" type="button" @click="cancelEdit">
                Annuler
            </button>

        </form>

    </div>

</template>

<script setup>

import { ref, watch } from "vue";

const props = defineProps({
    selectedAgent: Object
});

const emit = defineEmits([
    "save",
    "cancel"
]);

const editing = ref(false);

const agent = ref({
    nom: "",
    prenom: "",
    email: "",
    telephone: ""
});

watch(
    () => props.selectedAgent,
    (value) => {

        if (value) {

            editing.value = true;

            agent.value = { ...value };

        } else {

            editing.value = false;

            agent.value = {
                nom: "",
                prenom: "",
                email: "",
                telephone: ""
            }

        }

    },
    { immediate: true }
);

function saveAgent() {

    emit("save", { ...agent.value });

    agent.value = {
        nom: "",
        prenom: "",
        email: "",
        telephone: ""
    }

    editing.value = false;

}

function cancelEdit() {

    editing.value = false;

    emit("cancel");

}

</script>