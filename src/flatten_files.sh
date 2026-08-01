#!/bin/bash

# Nome della cartella di destinazione
DEST_DIR="files_paths"

# Crea la cartella di destinazione se non esiste
mkdir -p "$DEST_DIR"

echo "Scansione e copia dei file in corso..."

# Trova tutti i file ricorsivamente ed esclude cartelle di sistema/build
find . -type f \
  ! -path "./$DEST_DIR/*" \
  ! -path "./node_modules/*" \
  ! -path "./.git/*" \
  ! -path "./.astro/*" \
  ! -path "./dist/*" \
  ! -name "flatten_files.sh" \
  -print0 | while IFS= read -r -d '' file; do

    # 1. Rimuove il prefisso iniziale "./"
    rel_path="${file#./}"

    # 2. Sostituisce ogni "/" nel percorso con "_"
    new_filename="${rel_path//\//-}"

    # 3. Copia il file rinominato nella cartella target
    cp "$file" "$DEST_DIR/$new_filename"

    echo " -> Copiato: $new_filename"
done

echo "---------------------------------------"
echo "Completato! File salvati in './$DEST_DIR'."