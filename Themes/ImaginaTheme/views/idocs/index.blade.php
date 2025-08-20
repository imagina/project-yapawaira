@extends('layouts.master')

@section('meta')
    @if(isset($category->id))
        @include('idocs::frontend.partials.category.metas')
    @endif
@stop
@section('title')
    {{trans('idocs::frontend.publicDocuments')}} | @parent
@stop
@section('content')
    <div id="publicDocumentsAll" class="py-5">

        <div class="container">
            <div class="row">

                <div class="col-12">
                    <!--Translation  Title _ idocs::common.idocs.title -->
                    <h1 class="docs-title h3">
                        {{isset($category->id) ? $category->title : trans("idocs::common.title.idocs")}}
                    </h1>

                    <!-- Translation Description _ idocs::common.idocs.description -->
                    <div class="docs-description">
                        {!! isset($category->id) ? $category->description : trans("idocs::common.description.idocs") !!}
                    </div>
                </div>

                
                    @if(isset($category->id))
                        <div class="col-12 doc-list">
                            <livewire:isite::items-list
                                    moduleName="Idocs"
                                    entityName="Document"
                                    itemComponentNamespace="Modules\Idocs\View\Components\DocumentListItem"
                                    :params="[
                                        'filter' => [ 'categoryId' => $category->id ],
                                        'include' => [],
                                        'take' => 12
                                      ]"
                                    :showTitle="false"
                                    itemListLayout="one"
                                    itemComponentName="idocs::document-list-item"
                                    :responsiveTopContent="['mobile' => false, 'desktop' => false]"
                            />
                        </div>
                    @endif

                    <div class="col-12 interna">
                        <livewire:isite::items-list
                                moduleName="Idocs"
                                itemComponentName="idocs::category-list-item"
                                itemComponentNamespace="Modules\Idocs\View\Components\CategoryListItem"
                                entityName="Category"
                                :params="[
                                    'filter' => ['private' => false, 'parentId' => $category->id ?? null],
                                    'include' => [],
                                    'take' => 12
                                ]"
                                :showTitle="false"
                                itemListLayout="one"
                                :responsiveTopContent="['mobile' => false, 'desktop' => false]"
                        />
                    </div>

            </div>
        </div>

    </div>
    <style>

        .idocs-document-item-layout > .item {
            border: 0 !important;
            border-bottom: 2px solid #ccc !important;
        }
        #idocsDocumentItemLayout1 .download,
        #idocsDocumentItemLayout1 .downloaded,
        #idocsDocumentItemLayout1 .size,
        #idocsDocumentItemLayout1 .title-description {
            padding: 2px 15px !important; border-right: 0 !important;
        }

        /* TÍTULOS Y DESCRIPCIÓN */
        .docs-title {
            font-weight: 700;
            font-size: 28px;
            line-height: 30px;
            text-transform: uppercase;
            text-align: center;
            color: var(--primary);
        }

        .docs-description {
            font-weight: 400;
            font-size: 16px;
            line-height: 21px;
            max-width: 800px;
            margin: 0 auto 3rem;
            color: var(--primary);
            text-align: center;
        }

        /* ACORDEÓN */
        .accordion > .card {
            overflow: hidden;
            border: 0;
        }

        .accordion > .card > .card-header {
            background-color: #ffffff;
            margin: 4px;
            transition: 0.2s;
            box-shadow: 0 .125rem .25rem rgba(0, 0, 0, .075);
            border-radius: 16px;
            border: 0;
            padding: 14px 15px;
        }



        .accordion > .card > .card-header .card-title {
            font-weight: 400 !important;
            font-size: 20px;
            line-height: 22px;
            color: var(--primary);
        }

        .accordion > .card > .card-header .btn-link {
            text-decoration: none !important;
        }

        .accordion > .card > .card-header .card-title a {
            display: none;
        }

        .accordion > .card > .card-header.active {
            background-color: var(--primary);
            border-radius: 16px 16px 0 0;
        }

        .accordion > .card > .card-header.active .card-title {
            font-weight: 600 !important;
            color: #ffffff;
        }

        /* CUERPO DE TARJETA */
        .card-body {
            margin: -4px 4px 0;
        }

        .card-body .head {
            background: #E7F0FF;
        }

        .card-body .head span {
            font-weight: 500;
            font-size: 16px;
            line-height: 21px;
            text-align: justify;
            padding: 12px 0;
        }

        /* ÍTEMS DE DOCUMENTOS */
        #idocsDocumentItemLayout1 .item > div {
            display: flex;
            align-items: center;
            justify-content: center;
        }

        #idocsDocumentItemLayout1 .item > div:first-child {
            justify-content: start;
        }

        #idocsDocumentItemLayout1 .title-description .description,
        #idocsDocumentItemLayout1 .category-title {
            display: none;
        }

        #idocsDocumentItemLayout1 .download i {
            font-weight: 900;
            font-size: 24px;
            color: var(--secondary);
        }

        .document-list {
            margin-top: -9px;
        }

        .idocs-document-item-layout .title,
        .idocs-document-item-layout .size,
        .idocs-document-item-layout .downloaded {
            font-weight: 400;
            font-size: 16px;
            line-height: 21px;
            text-align: justify;
            color: #687996;
        }

        /* ICONO DE COLAPSE */
        .btn-collapse i.fa {
            transition: transform 0.3s ease;
        }

        .btn-collapse i.fa:before {
            content: "\f0d7";
        }

        .btn-collapse:not(.collapsed) i.fa {
            color: #ffffff;
            transform: rotate(180deg);
        }

        /* MEDIA QUERIES */
        @media (max-width: 991.98px) {
            .card-body .head span {
                font-size: 16px;
                line-height: 20px;
                padding: 10px 0;
            }
            .docs-title {
                font-size: 30px;
                line-height: 40px;
            }
            .accordion > .card > .card-header {
                padding: 15px;
            }
            .accordion > .card > .card-header .card-title {
                font-size: 18px;
                line-height: 20px;
            }
            .docs-description {
                font-size: 16px;
                line-height: 20px;
            }
            .idocs-document-item-layout .title,
            .idocs-document-item-layout .size,
            .idocs-document-item-layout .downloaded {
                font-size: 15px !important;
                line-height: 20px;
            }

            .idocs-document-item-layout .title span,
            .idocs-document-item-layout .size span,
            .idocs-document-item-layout .downloaded span {
                margin-right: 5px;
            }
        }

        @media (max-width: 767.98px) {
            .docs-title {
                font-size: 26px;
                line-height: 34px;
            }

        }

        /* Paginacion */
        .document-list-pagination {
            margin-top: 30px;
        }
        .document-list-pagination .page-item.disabled .page-link {
            color: var(--light);
            background-color: transparent;
        }
        .document-list-pagination .page-item.active .page-link {
            background-color: var(--secondary);
            color: #ffffff;
        }
        .document-list-pagination .page-link {
            color: var(--dark);
            background-color: transparent;
            width: 25px;
            height: 25px;
            font-size: 14px;
            line-height: 14px;
            border-radius: 50% !important;
            margin: 0;
            padding: 0;
            justify-content: center;
            align-items: center;
            display: inline-flex;
        }


    </style>
    <script>
        document.addEventListener("DOMContentLoaded", function () {
            const collapses = document.querySelectorAll('.collapse');

            collapses.forEach(collapse => {
                const updateHeaderClass = () => {
                    const headerId = collapse.getAttribute('aria-labelledby');
                    const header = document.getElementById(headerId);
                    if (header) {
                        if (collapse.classList.contains('show')) {
                            header.classList.add('active');
                        } else {
                            header.classList.remove('active');
                        }
                    }
                };

                // Inicializa el estado
                updateHeaderClass();

                // Bootstrap 4 usa eventos personalizados
                $(collapse).on('shown.bs.collapse hidden.bs.collapse', function () {
                    updateHeaderClass();
                });
            });
        });
    </script>
@stop
