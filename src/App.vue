<template>

    <div>

        <h1>Gestion des Agents</h1>

        <AgentForm :selectedAgent="selectedAgent" @save="saveAgent" @cancel="selectedAgent = null" />

        <hr>

        <AgentList :agents="agents" @edit="editAgent" @delete="deleteAgent" />

    </div>

</template>

<script setup>

import { ref, onMounted } from "vue";

import AgentForm from "./components/AgentForm.vue";

import AgentList from "./components/AgentList.vue";

import agentService from "./services/agentService";

const agents = ref([]);

const selectedAgent = ref(null);

async function loadAgents() {

    const response = await agentService.getAgents();

    agents.value = response.data;

}

onMounted(loadAgents);

async function saveAgent(agent) {

    if (agent.id) {

        await agentService.updateAgent(agent.id, agent);

    } else {

        await agentService.addAgent(agent);

    }

    selectedAgent.value = null;

    loadAgents();

}

function editAgent(agent) {

    selectedAgent.value = { ...agent };

}

async function deleteAgent(id) {

    if (confirm("Supprimer cet agent ?")) {

        await agentService.deleteAgent(id);

        loadAgents();

    }

}

</script>