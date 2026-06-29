<template>

    <div>

        <h2>Liste des agents</h2>

        <table border="1">

            <thead>

                <tr>

                    <th>ID</th>
                    <th>Nom</th>
                    <th>Prénom</th>
                    <th>Email</th>
                    <th>Téléphone</th>
                    <th>Actions</th>

                </tr>

            </thead>

            <tbody>

                <tr v-for="agent in agents" :key="agent.id">

                    <td>{{ agent.id }}</td>
                    <td>{{ agent.nom }}</td>
                    <td>{{ agent.prenom }}</td>
                    <td>{{ agent.email }}</td>
                    <td>{{ agent.telephone }}</td>
                    <td>

                        <button @click="$emit('edit', agent)">
                            Modifier
                        </button>

                        <button @click="$emit('delete', agent.id)">
                            Supprimer
                        </button>

                    </td>

                </tr>

            </tbody>

        </table>

    </div>

</template>

<script setup>

defineProps({
    agents: Array
});

defineEmits([
    "edit",
    "delete"
]);

</script>